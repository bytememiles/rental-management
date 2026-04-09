import type {
  ListingAdvancedFilterCondition,
  ListingsAdvancedSearchState,
} from "../features/listings/advancedSearch/types";

export function buildAdvancedFiltersQueryParams(
  conditions: ListingAdvancedFilterCondition[],
): Record<string, string> {
  const params: Record<string, string> = {};
  conditions.forEach((c, idx) => {
    params[`filters[${idx}][field]`] = c.field;
    params[`filters[${idx}][op]`] = c.op;
    params[`filters[${idx}][value]`] = c.value;
  });
  return params;
}

export function removeAdvancedFiltersQueryParams(
  current: URLSearchParams,
): URLSearchParams {
  const next = new URLSearchParams(current);
  for (const key of Array.from(next.keys())) {
    if (key.startsWith("filters[")) next.delete(key);
  }
  return next;
}

export function parseAdvancedFiltersFromSearchParams(
  searchParams: URLSearchParams,
): ListingAdvancedFilterCondition[] {
  // Reconstruct indices present in filters[<i>][...]
  const indices = new Set<number>();
  for (const key of Array.from(searchParams.keys())) {
    const m = key.match(/^filters\[(\d+)\]\[field\]$/);
    if (m) indices.add(Number(m[1]));
  }

  const result: ListingAdvancedFilterCondition[] = [];
  for (const idx of Array.from(indices).sort((a, b) => a - b)) {
    const field = searchParams.get(`filters[${idx}][field]`);
    const op = searchParams.get(`filters[${idx}][op]`);
    const value = searchParams.get(`filters[${idx}][value]`) ?? "";
    if (!field || !op) continue;
    if (value.trim() === "") continue;
    result.push({
      field: field as ListingAdvancedFilterCondition["field"],
      op: op as ListingAdvancedFilterCondition["op"],
      value,
    });
  }
  return result;
}

export function buildLocationQueryParams(
  state: ListingsAdvancedSearchState["location"],
): Record<string, string> {
  const params: Record<string, string> = {};
  if (state.locationQuery.trim())
    params.location_query = state.locationQuery.trim();

  if (state.useRadius) {
    if (state.radiusMiles.trim())
      params.radius_miles = state.radiusMiles.trim();
    if (state.centerLat.trim()) params.center_lat = state.centerLat.trim();
    if (state.centerLng.trim()) params.center_lng = state.centerLng.trim();
  }

  return params;
}
