import { eq, and } from "drizzle-orm";
import { createProcedure } from "@/server/procedure";
import { products } from "@/drizzle/schema";
import { uploadPhoto } from "@/lib/cloudinary/uploadPhoto";
import { ProductBackendSchema } from "../schemas/productSchema";
import { slugify } from "@/lib/slugify";
import { redisDel } from "@/lib/redis";

//................................................................................................
export const createProduct = createProcedure({
  schema: ProductBackendSchema,
  protectAdmin: true,
  handler: async ({ context, input }) => {
    
    // Check existing data
    const existData = await context.db
      .select()
      .from(products)
      .where(and(eq(products.name, input.name)))
      .limit(1);

    if (existData.length === 1) {
      return "Exist";
    }

    const { secure_url, public_id } = await uploadPhoto(
      input.photo,
      "products",
    );

    const slug = slugify(input.name);

    const data = await context.db
      .insert(products)
      .values({
        name: input.name,
        slug,
        description: input.description,

        category: input.categoryId,
        price: input.price,
        photo: secure_url,
        photoPublicId: public_id,
      })
      .returning();

      await redisDel('products:1::')

    return { data, status: 201 };
  },
});
