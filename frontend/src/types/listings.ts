export type ListingSort =
  | "days_on_market_desc"
  | "days_on_market_asc"
  | "rent_desc"
  | "rent_asc";

export type AdvancedFilterField = "beds" | "baths" | "sqft" | "rent_amount";

export type AdvancedFilterOp = "eq" | "gte" | "lte";

export type ListingAdvancedFilterCondition = {
  field: AdvancedFilterField | "";
  op: AdvancedFilterOp | "";
  value: string;
};

export type AdvancedSearchLocation = {
  locationQuery: string;
  useRadius: boolean;
  radiusMiles: string;
  centerLat: string;
  centerLng: string;
};

export type ListingsAdvancedSearchState = {
  conditions: ListingAdvancedFilterCondition[];
  location: AdvancedSearchLocation;
};
