import { eq, and } from "drizzle-orm";
import { createProcedure } from "@/server/procedure";
import { employees } from "@/drizzle/schema";
import { uploadPhoto } from "@/lib/cloudinary/uploadPhoto";
import { EmployeeSchema } from "../schemas/EmployeeSchema";

//................................................................................................
export const createEmployee = createProcedure({
  schema: EmployeeSchema,
  protectAdmin: true,
  handler: async ({ context, input }) => {

    
    // Check existing data
    const existData = await context.db
      .select()
      .from(employees)
      .where(and(eq(employees.name, input.name)))
      .limit(1);

    if (existData.length === 1) {
      return "Exist";
    }

    const { secure_url, public_id } = await uploadPhoto(
      input.photo,
      "employees",
    );

    const data = await context.db
      .insert(employees)
      .values({
        name: input.name,
        email: input.email,
        phone: input.phone,
        position: input.position,
        qualification: input.qualification,
        bio: input.bio,
        photo: secure_url,
        photoPublicId: public_id,
      })
      .returning();

    return { data, status: 201 };
  },
});
