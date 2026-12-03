import { eq, and } from "drizzle-orm";
import { createProcedure } from "@/server/procedure";
import { products } from "@/drizzle/schema";
import { slugify } from "@/lib/slugify";
import { ProductEditBackendSchema } from "../schemas/productEditSchema";

//................................................................................................
export const updateProduct = createProcedure({
  schema: ProductEditBackendSchema,
  protectAdmin: true,
  handler: async ({ context, input }) => {
    // Check existing data
    const existData = await context.db
      .select()
      .from(products)
      .where(and(eq(products.id, input.productId)))
      .limit(1);

    if (existData.length === 0) {
      return "NotFound";
    }

    const slug = slugify(input.name);

    const data = await context.db
      .update(products)
      .set({
        name: input.name,
       
        description: input.description,
        price: input.price,
        isActive: input.isActive === "true" ? true : false,
        inStock: input.inStock === "true" ? true : false,
        updatedAt: new Date(),
      })
      .where(eq(products.id, input.productId))
      .returning();

    return { data, status: 202 };
  },
});
