import { z } from "zod";

const MAX_FILE_SIZE = 3 * 1024 * 1024; // 3MB
const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
];

export const ProductBackendSchema = z.object({
  name: z
    .string()
    .min(1, { message: "Name is required" })
    .max(50, { message: "Name should not be more than 50 letters" }),


  price: z.number().min(100, { message: "Price is required" }),

  categoryId: z.string().min(1, { message: "Category is required" }),

  description: z
    .string()
    .min(1, { message: "Description is required." })
    .max(500, { message: "Description should be atleast 500" }),

  photo: z
    .instanceof(File)
    .refine((file) => file.size <= MAX_FILE_SIZE, {
      message: "File size must be less than 3MB",
    })
    .refine((file) => ACCEPTED_IMAGE_TYPES.includes(file.type), {
      message: "Only JPEG, JPG, PNG, and WEBP formats are accepted",
    }),
});
export const ProductSchema = z.object({
  name: z
    .string()
    .min(1, { message: "Name is required" })
    .max(30, { message: "Name should not be more than 30 letters" }),

  price: z.number().min(100, { message: "Price is required" }),

  description: z
    .string()
    .min(1, { message: "Description is required." })
    .max(500, { message: "Description should be atleast 500" }),

  photo: z
    .instanceof(File)
    .refine((file) => file.size <= MAX_FILE_SIZE, {
      message: "File size must be less than 3MB",
    })
    .refine((file) => ACCEPTED_IMAGE_TYPES.includes(file.type), {
      message: "Only JPEG, JPG, PNG, and WEBP formats are accepted",
    }),
});

export type ProductSchemaType = z.infer<typeof ProductSchema>;
