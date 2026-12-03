import { eq, and } from "drizzle-orm";
import { createProcedure } from "@/server/procedure";
import { projects } from "@/drizzle/schema";
import { uploadPhoto } from "@/lib/cloudinary/uploadPhoto";
import { ProjectBackendSchema } from "../schemas/projectSchema";
import { slugify } from "../lib/slugify";
import { redis } from "@/lib/redis";

//................................................................................................
export const createProject = createProcedure({
  schema: ProjectBackendSchema,
  protectAdmin: true,
  handler: async ({ context, input }) => {
    // Check existing data
    const existData = await context.db
      .select()
      .from(projects)
      .where(and(eq(projects.projectName, input.projectName)))
      .limit(1);

    if (existData.length === 1) {
      return "Exist";
    }

    const photos = [];

    for (const photo of input.photos) {
      const { secure_url, public_id } = await uploadPhoto(photo, "projects");
      photos.push({ photo: secure_url, photoPublicId: public_id });
    }
  

    const slug = slugify(input.projectName);

    const data = await context.db
      .insert(projects)
      .values({
        projectName: input.projectName,
        slug,
        description: input.description,
        photos,
      })
      .returning();
    await redis.incr("projects:version");

    return { data, status: 201 };
  },
});
