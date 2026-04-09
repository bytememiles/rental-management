import type { ListingAdvancedFilterCondition } from "@/types/listings";

export const ADVANCED_SEARCH_FIELD_OPTIONS = [
  { label: "Beds", value: "beds" },
  { label: "Baths", value: "baths" },
  { label: "Sqft", value: "sqft" },
  { label: "Rent", value: "rent_amount" },
] satisfies { label: string; value: ListingAdvancedFilterCondition["field"] }[];

export const ADVANCED_SEARCH_OP_OPTIONS = [
  { label: "=", value: "eq" },
  { label: "≥", value: "gte" },
  { label: "≤", value: "lte" },
] satisfies { label: string; value: ListingAdvancedFilterCondition["op"] }[];

export function createEmptyAdvancedFilterCondition(): ListingAdvancedFilterCondition {
  return { field: "", op: "", value: "" };
}
