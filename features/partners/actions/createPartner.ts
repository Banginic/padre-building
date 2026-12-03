import { serverPost } from "@/components/index";
import { PartnerTypes } from "../types";

export async function createPartner(body: FormData) {
  return serverPost<PartnerTypes>({
    endpoint: "/partners",
    method: "POST",
    body,
    title: "partner",
  });
}
