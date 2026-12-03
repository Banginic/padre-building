import { and,  ilike, desc, count, ne } from "drizzle-orm";
import { createProcedure } from "@/server/procedure";
import { z } from "zod";
import { projects } from "@/drizzle/schema";
import { redis, redisGet, redisSet } from "@/lib/redis";

//................................................................................................
export const getprojects = createProcedure({
  schema: z.object({
    page: z.coerce.number().optional(),
    limit: z.coerce.number().optional(),
    category: z.string().optional(),
    subcategory: z.string().optional(),
    search: z.string().optional(),
    exclusion: z.string().optional(),
  }),

  handler: async ({ context, input }) => {
    const search = input.search ?? "";
    const category = input.category ?? "";
    const subcategory = input.subcategory ?? "";
    const exclusion = input.exclusion ?? "";
    const page = input.page ?? 1;
    const limit = input.limit ?? 20;

    const offset = (page - 1) * limit;

    const version = (await redis.get("projects:version")) ?? 1;

    const cacheKey = [
      "projects",
      version,
      page,
      limit,
      category,
      subcategory,
    ].join(":");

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

    // Filters
    const filters = [];

    // Search filter
    if (search.trim()) {
      filters.push(ilike(projects.projectName, `%${input.search}%`));
    }

    // Exclusion filter
    if (exclusion.trim()) {
      filters.push(ne(projects.id, exclusion));
    }

    // Get projects
    const data = await context.db
      .select()
      .from(projects)
      .where(and(...filters))
      .orderBy(desc(projects.createdAt))
      .limit(limit)
      .offset(offset);

    // Count total
    const total = await context.db
      .select({
        count: count(),
      })
      .from(projects)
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
