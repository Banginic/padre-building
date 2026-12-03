import { clientFetch } from "@/components/index";
import { PartnerTypes } from "../types";


export async function getPartners() {
  return clientFetch<PartnerTypes>({
    endpoint: "/partners",
    method: "GET",
    title: "partner",
  });
}
