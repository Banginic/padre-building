import { clientFetch } from "@/components/index";
import { CountTypes } from "@/models/types";

export async function getProductCount() {
  return clientFetch<CountTypes>({
    endpoint: `/products/count`,
    method: "GET",
    title: "product count",
  });
}
