import { eq } from "drizzle-orm";
import { createProcedure } from "@/server/procedure";
import { z } from "zod";
import { employees } from "@/drizzle/schema";

//................................................................................................
export const getEmployee = createProcedure({
  schema: z.object({
    id: z.string({ message: "ID is required" }),
  }),
 protectAdmin: true,
  handler: async ({ context, input }) => {
    const data = await context.db
      .select()
      .from(employees)
      .where(eq(employees.id, input.id))
      .limit(1);

    if (data.length === 0) {
      return "NotFound";
    }

    return {
      data,
    };
  },
});
