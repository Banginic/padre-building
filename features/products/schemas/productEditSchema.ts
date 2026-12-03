import { z } from "zod";

export const ProductEditBackendSchema = z.object({
  name: z
    .string()
    .min(1, { message: "Name is required" })
    .max(50, { message: "Name should not be more than 50 letters" }),

  productId: z.string().min(1, { message: "Product ID is required" }),



  price: z.number().min(100, { message: "Price is required" }),


  inStock: z.string().min(1, { message: "Stock is required" }),

  isActive: z.string().min(1, { message: "Status is required" }),

  description: z
    .string()
    .min(1, { message: "Description is required." })
    .max(500, { message: "Description should be atleast 500" }),
});

export type ProductBackendEditSchemaType = z.infer<typeof ProductEditBackendSchema>;

export const ProductEditSchema = z.object({
  name: z
    .string()
    .min(1, { message: "Name is required" })
    .max(30, { message: "Name should not be more than 30 letters" }),

  productId: z.string().min(1, { message: "Product ID is required" }),

  price: z.number().min(100, { message: "Price is required" }),

  description: z
    .string()
    .min(1, { message: "Description is required." })
    .max(500, { message: "Description should be atleast 500" }),
});

export type ProductEditSchemaType = z.infer<typeof ProductEditSchema>;
