import { deleteTestimonial } from "@/features/testimonials/procedures/delete-testimonial";
import { getTestimonial } from "@/features/testimonials/procedures/get-testimonial";
import { createContext } from "@/server/context";

//  ------------------------------------------------------
export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const paramsId = await params;
  const ctx = await createContext(req);
  return getTestimonial(req, ctx, paramsId);
}

//  ------------------------------------------------------
export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const paramsId = await params;
  const ctx = await createContext(req);
  return deleteTestimonial(req, ctx, paramsId);
}

