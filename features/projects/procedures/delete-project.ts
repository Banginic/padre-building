import { eq } from "drizzle-orm";
import { createProcedure } from "@/server/procedure";
import { z } from "zod";
import { db } from "@/drizzle";
import { projects } from "@/drizzle/schema";
import { deletePhoto } from "@/lib/cloudinary/deletePhoto";
import { redis } from "@/lib/redis";

//................................................................................................
export const deleteProject = createProcedure({
  schema: z.object({
    id: z.string({ message: "ID is required." }),
  }),
  protectAdmin: true,

  handler: async ({ context, input }) => {
    // Find existing data

    const data = await context.db
      .select()
      .from(projects)
      .where(eq(projects.id, input.id))
      .limit(1);

    if (data.length === 0) {
      return "NotFound";
    }

    // Delete project photos
    for (const photo of data[0].photos) {
      await deletePhoto(photo.photoPublicId);
    }

    await db.delete(projects).where(eq(projects.id, input.id));
    await redis.incr("projects:version");

    return { data: [], status: 203 };
  },
});
