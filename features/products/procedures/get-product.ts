import { eq } from "drizzle-orm";
import { createProcedure } from "@/server/procedure";
import { z } from "zod";
import { productCategories, products } from "@/drizzle/schema";

//................................................................................................
export const getProduct = createProcedure({
  schema: z.object({
    id: z.string({ message: "ID is required" }),
  }),

  handler: async ({ context, input }) => {
    const data = await context.db
      .select({
        id: products.id,
        slug: products.slug,
        name: products.name,
        photo: products.photo,
        category: productCategories.name,
        price: products.price,
        isActive: products.isActive,
        inStock: products.inStock,
        description: products.description,
        updatedAt: products.updatedAt
      })
      .from(products)
      .leftJoin(productCategories, eq(productCategories.id, products.category))
      .where(eq(products.slug, input.id))
      .limit(1);

    if (data.length === 0) {
      return "NotFound";
    }

    return {
      data,
    };
  },
});
