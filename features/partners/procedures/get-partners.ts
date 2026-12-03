import { createProcedure } from "@/server/procedure";
import { z } from "zod";
import { partners } from "@/drizzle/schema";
import { redisGet, redisSet } from "@/lib/redis";

//................................................................................................
export const getPartners = createProcedure({
  schema: z.object({}),

  handler: async ({ context, input }) => {
    const cacheKey = ["partners"].join(":");

    const cached = await redisGet<{
      data: typeof data;
    }>(cacheKey);

    if (cached) {
      return cached;
    }
    const data = await context.db.select().from(partners).orderBy().limit(12);

    await redisSet(cacheKey, data, 300);

    return {
      data,
    };
  },
});
