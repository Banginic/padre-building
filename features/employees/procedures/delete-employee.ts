import { eq } from "drizzle-orm";
import { createProcedure } from "@/server/procedure";
import { z } from "zod";
import { db } from "@/drizzle";
import { employees } from "@/drizzle/schema";
import { deletePhoto } from "@/lib/cloudinary/deletePhoto";

//................................................................................................
export const deleteEmployee = createProcedure({
  schema: z.object({
    id: z.string({ message: "ID is required." }),
  }),
  protectAdmin: true,

  handler: async ({ context, input }) => {
    // Find existing data

    const data = await context.db
      .select({
        id: employees.id,
        photoPublicId: employees.photoPublicId
      })
      .from(employees)
      .where(eq(employees.id, input.id))
      .limit(1);

    if (data.length === 0) {
      return "NotFound";
    }

    await deletePhoto(data[0].photoPublicId);
    
    await db.delete(employees)
    .where(eq(employees.id, input.id));

    return { data: [], status: 203 };
  },
});
