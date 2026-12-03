import { z } from "zod";

export const EditProjectSchema = z.object({
  projectId: z.string(),
  projectName: z
    .string()
    .min(1, { message: "Project name is required" })
    .max(70, { message: "Project name should not be more than 70 letters" }),

  description: z
    .string()
    .min(1, { message: "Description is required" })
    .max(500, {
      message: "Description should not be more than 500 letters",
    }),
});

export type EditProjectSchemaType = z.infer<typeof EditProjectSchema>;
