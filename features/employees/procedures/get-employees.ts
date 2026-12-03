import { sql, desc, asc, count } from "drizzle-orm";
import { createProcedure } from "@/server/procedure";
import { z } from "zod";
import { employees } from "@/drizzle/schema";

//................................................................................................
export const getEmployees = createProcedure({
  schema: z.object({
    page: z.coerce.number().optional(),
    limit: z.coerce.number().optional(),
    category: z.string().optional(),
    search: z.string().optional(),
  }),

  handler: async ({ context, input }) => {
    const page = input.page ?? 1;
    const limit = input.limit ?? 20;

    const offset = (page - 1) * limit;

    const data = await context.db
      .select()
      .from(employees)
      .orderBy(
        sql`CASE ${employees.position}
      WHEN 'Coordinator' THEN 1
      WHEN 'Pharmacist' THEN 2
      WHEN 'Accountant' THEN 3
      WHEN 'Pharm. Technician' THEN 4
      WHEN 'Cashier' THEN 5
      WHEN 'Pharm. Attendant' THEN 6
      WHEN 'Genitor' THEN 7
      ELSE 8
    END`,
        desc(employees.createdAt),
      )
      .limit(limit)
      .offset(offset);

    // Count total
    const total = await context.db
      .select({
        count: count(),
      })
      .from(employees);

    return {
      data,
      pagination: {
        page: input.page,
        limit,
        total: total[0].count,
        totalPages: Math.ceil(total[0].count / limit),
      },
    };
  },
});
