import { z } from "zod";

const MAX_FILE_SIZE = 3 * 1024 * 1024; // 3MB
const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
];

export const EmployeeSchema = z.object({
  name: z
    .string()
    .min(1, { message: "Name is required" })
    .max(30, { message: "Name should not be more than 30 letters" }),

  position: z
    .string()
    .min(1, { message: "Position is required" })
    .max(50, { message: "Position should not be more than 50 letters" }),

  qualification: z
    .string()
    .min(1, { message: "Qualification  is required" })
    .max(50, {
      message: "Qualification name should not be more than 50 letters",
    }),

  phone: z
    .string()
    .min(9, { message: "Phone number is required." })
    .max(15, { message: "Phone number should be at most 15" }),

  email: z
    .string()
    .min(1, { message: "Email is required." })
    .max(50, { message: "Email should be atleast 50" })
    .email(),

  bio: z
    .string()
    .min(1, { message: "Bio is required." })
    .max(500, { message: "Bio should be atleast 500" }),

  photo: z
    .instanceof(File)
    .refine((file) => file.size <= MAX_FILE_SIZE, {
      message: "File size must be less than 3MB",
    })
    .refine((file) => ACCEPTED_IMAGE_TYPES.includes(file.type), {
      message: "Only JPEG, JPG, PNG, and WEBP formats are accepted",
    }),
});

export type EmployeeSchemaType = z.infer<typeof EmployeeSchema>;
