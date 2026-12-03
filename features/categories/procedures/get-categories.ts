import { createProcedure } from "@/server/procedure";
import { productCategories } from "@/drizzle/schema";
import { z } from "zod";
import { redisGet, redisSet } from "@/lib/redis";

//................................................................................................
export const getCategories = createProcedure({
  schema: z.object({}),

  handler: async ({ context, input }) => {
    const cachkey = 'category'
    const cached = await redisGet(cachkey);
    if(cachkey){
      return cached
    }
    // Find existing data
    const data = await context.db.select().from(productCategories);

    if (data.length === 0) {
      return "Empty";
    }

    await redisSet(cachkey, data, 86400)

    return  data ;
  },
});
