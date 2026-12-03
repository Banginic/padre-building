import { desc, count, eq, and, ilike } from "drizzle-orm";
import { createProcedure } from "@/server/procedure";
import { z } from "zod";
import { productCategories, products } from "@/drizzle/schema";
import { redisGet, redisSet } from "@/lib/redis";

export const getProducts = createProcedure({
  schema: z.object({
    page: z.coerce.number().optional(),
    limit: z.coerce.number().optional(),

    category: z.string().optional(),
    search: z.string().optional(),

    isActive: z.boolean().optional(),
    inStock: z.boolean().optional(),
  }),

  handler: async ({ context, input }) => {
    const page = input.page ?? 1;
    const limit = input.limit ?? 20;

    const offset = (page - 1) * limit;
    const searchKey = input.search ?? '';
    const categoryKey = input.category ?? '';

    const cacheKey = ["products", page, searchKey, categoryKey].join(":");

    const cached = await redisGet<{
      data: typeof data;
      pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
      };
    }>(cacheKey);

    if (cached) {
      return cached;
    }

    const filters = [];

    // Category
    if (input.category) {
      filters.push(eq(products.category, input.category));
    }

    // Active status
    if (input.isActive !== undefined) {
      filters.push(eq(products.isActive, input.isActive));
    }

    // Stock status
    if (input.inStock !== undefined) {
      filters.push(eq(products.inStock, input.inStock));
    }

    // Search
    if (input.search?.trim()) {
      filters.push(ilike(products.name, `%${input.search.trim()}%`));
    }

    // Products
    const data = await context.db
      .select({
        id: products.id,
        name: products.name,
        slug: products.slug,
        price: products.price,
        photo: products.photo,
        category: productCategories.name,
        inStock: products.inStock,
        updatedAt: products.updatedAt,
      })
      .from(products)
      .leftJoin(productCategories, eq(productCategories.id, products.category))
      .where(and(...filters))
      .orderBy(desc(products.createdAt))
      .limit(limit)
      .offset(offset);

    // Total count
    const total = await context.db
      .select({
        count: count(),
      })
      .from(products)
      .leftJoin(productCategories, eq(productCategories.id, products.category))
      .where(and(...filters));

    const payload = {
      data,
      pagination: {
        page: input.page,
        limit,
        total: total[0].count,
        totalPages: Math.ceil(total[0].count / limit),
      },
    };
    await redisSet(cacheKey, payload, 86400);

    return payload;
  },
});
