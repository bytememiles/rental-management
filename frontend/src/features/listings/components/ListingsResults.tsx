import { Grid, VStack } from "@chakra-ui/react";
import { Link, useLocation } from "react-router-dom";
import type { Listing } from "../../../api/listings";
import { ListingCard } from "./ListingCard";
import { ListingRow } from "./ListingRow";

export function ListingsResults({
  listings,
  view,
  density,
}: {
  listings: Listing[];
  view: "grid" | "list";
  density: "comfortable" | "compact";
}) {
  const location = useLocation();
  const from = location.pathname + location.search;
  const toListing = (id: number) => {
    const sp = new URLSearchParams();
    sp.set("from", from);
    return `/listings/${id}?${sp.toString()}`;
  };

  if (view === "list") {
    return (
      <VStack gap="4" align="stretch">
        {listings.map((listing) => (
          <Link
            key={listing.id}
            to={toListing(listing.id)}
            state={{ from }}
            style={{ textDecoration: "none", display: "flex" }}
          >
            <ListingRow listing={listing} density={density} />
          </Link>
        ))}
      </VStack>
    );
  }

  return (
    <Grid
      templateColumns={{
        base: "minmax(0, 1fr)",
        md: "repeat(2, minmax(0, 1fr))",
        lg: "repeat(3, minmax(0, 1fr))",
      }}
      gap="6"
    >
      {listings.map((listing) => (
        <Link
          key={listing.id}
          to={toListing(listing.id)}
          state={{ from }}
          style={{ textDecoration: "none", display: "flex" }}
        >
          <ListingCard listing={listing} density={density} />
        </Link>
      ))}
    </Grid>
  );
}
