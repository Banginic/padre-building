import { createProcedure } from "@/server/procedure";
import { uploadPhoto } from "@/lib/cloudinary/uploadPhoto";
import { partners } from "@/drizzle/schema";
import { PartnerSchema } from "../schemas/partnerSchema";
import { redisDel } from "@/lib/redis";
import { eq } from "drizzle-orm";

//................................................................................................
export const createPartner = createProcedure({
  schema: PartnerSchema,
  protectAdmin: true,
  handler: async ({ context, input }) => {
    const { secure_url, public_id } = await uploadPhoto(
      input.photo,
      "partners",
    );

    const existData = await context.db
      .select({ name: partners.name })
      .from(partners)
      .where(eq(partners.name, input.name))
      .limit(1);

    if (existData.length === 1) {
      return "Exist";
    }

    const data = await context.db
      .insert(partners)
      .values({
        photo: secure_url,
        photoPublicId: public_id,
        name: input.name,
      })
      .returning();

    await redisDel("partners");

    return { data, status: 201 };
  },
});
