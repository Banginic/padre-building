import { clientFetch } from "@/components/index";
import { CountTypes } from "@/models/types";

export async function getPartnerCound() {
  return clientFetch<CountTypes>({
    endpoint: `/partners/count`,
    method: "GET",
    title: "partner count",
  });
}
