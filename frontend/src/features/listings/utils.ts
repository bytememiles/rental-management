import type { Listing } from "../../api/listings";

export type ListingSort =
  | "days_on_market_desc"
  | "days_on_market_asc"
  | "rent_desc"
  | "rent_asc";

export function formatShortDate(iso: string): string {
  const date = new Date(iso);
  return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
}

export function sortListings(listings: Listing[], sort: ListingSort | null) {
  const next = [...listings];
  if (!sort) return next;

  const byNumber =
    (accessor: (l: Listing) => number, dir: "asc" | "desc") =>
    (a: Listing, b: Listing) => {
      const d = accessor(a) - accessor(b);
      return dir === "asc" ? d : -d;
    };

  if (sort === "days_on_market_desc") {
    next.sort(byNumber((l) => l.days_on_market, "desc"));
  } else if (sort === "days_on_market_asc") {
    next.sort(byNumber((l) => l.days_on_market, "asc"));
  } else if (sort === "rent_desc") {
    next.sort(byNumber((l) => l.market_rent, "desc"));
  } else if (sort === "rent_asc") {
    next.sort(byNumber((l) => l.market_rent, "asc"));
  }

  return next;
}
