import { eq } from "drizzle-orm";
import { createProcedure } from "@/server/procedure";
import { z } from "zod";
import { db } from "@/drizzle";
import { productCategories } from "@/drizzle/schema";
import { redisDel } from "@/lib/redis";

//................................................................................................
export const deleteCategory = createProcedure({
  schema: z.object({
    id: z.string({ message: "ID is required." }),
  }),
  protectAdmin: true,

  handler: async ({ context, input }) => {
    // Find existing data

    const data = await context.db
      .select()
      .from(productCategories)
      .where(eq(productCategories.id, input.id))
      .limit(1);

    if (data.length === 0) {
      return "NotFound";
    }

    await db
      .delete(productCategories)
      .where(eq(productCategories.id, input.id));

      await redisDel('category')

    return { data: [], status: 203 };
  },
});
