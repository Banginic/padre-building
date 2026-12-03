import { eq } from "drizzle-orm";
import { createProcedure } from "@/server/procedure";
import { z } from "zod";
import { db } from "@/drizzle";
import { partners } from "@/drizzle/schema";
import { deletePhoto } from "@/lib/cloudinary/deletePhoto";
import { redisDel } from "@/lib/redis";

//................................................................................................
export const deletePartner = createProcedure({
  schema: z.object({
    id: z.string({ message: "ID is required." }),
  }),
  protectAdmin: true,

  handler: async ({ context, input }) => {
    // Find existing data

    const data = await context.db
      .select()
      .from(partners)
      .where(eq(partners.id, input.id))
      .limit(1);

    if (data.length === 0) {
      return "NotFound";
    }

    await deletePhoto(data[0].photoPublicId);
    await db.delete(partners).where(eq(partners.id, input.id));
    await redisDel('partners')

    return { data: [], status: 203 };
  },
});
