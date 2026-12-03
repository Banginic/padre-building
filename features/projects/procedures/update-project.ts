import { eq } from "drizzle-orm";
import { createProcedure } from "@/server/procedure";
import { projects } from "@/drizzle/schema";
import { EditProjectSchema } from "../schemas/editProjectSchema";
import { z } from "zod";
import { redis } from "@/lib/redis";

//................................................................................................
const schema = EditProjectSchema.extend({
  id: z.string({ message: "ID is required!" }),
});
export const updateProject = createProcedure({
  schema,
  protectAdmin: true,
  handler: async ({ context, input }) => {
    // Check existing data
    const existData = await context.db
      .select()
      .from(projects)
      .where(eq(projects.id, input.id))
      .limit(1);

    if (existData.length === 0) {
      return "NotFound";
    }

    const data = await context.db
      .update(projects)
      .set({
        projectName: input.projectName,
        description: input.description,
        updatedAt: new Date()
      })
      .where(eq(projects.id, input.id))
      .returning();
      
      await redis.incr("projects:version");

    return { data, status: 202 };
  },
});
