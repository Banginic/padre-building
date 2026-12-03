import { APIResponse } from "@/models/types";

export interface CategoryType {
    name: string;
    id: string;
}

export interface CategoryTypes extends APIResponse {
    data: CategoryType[] | []
}