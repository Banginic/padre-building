import { eq } from "drizzle-orm";
import { createProcedure } from "@/server/procedure";
import { productCategories } from "@/drizzle/schema";
import { CategorySchema } from "../schemas/categorySchema";
import { redisDel } from "@/lib/redis";

export const createCategory = createProcedure({
  schema: CategorySchema,
  protectAdmin: true,
  handler: async ({ context, input }) => {

    const existData = await context.db
      .select()
      .from(productCategories)
      .where(eq(productCategories.name, input.name))
      .limit(1);

    if (existData.length > 0) {
      return "Exist";
    }


    const data = await context.db
      .insert(productCategories)
      .values({
        name: input.name,
      })
      .returning();

       await redisDel('category')

    return {
      data,
      status: 201,
    };
  },
});
