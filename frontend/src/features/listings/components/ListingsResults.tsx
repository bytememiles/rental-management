import { Grid, VStack } from "@chakra-ui/react";
import { Link } from "react-router-dom";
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
  if (view === "list") {
    return (
      <VStack gap="4" align="stretch">
        {listings.map((listing) => (
          <Link
            key={listing.id}
            to={`/listings/${listing.id}`}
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
          to={`/listings/${listing.id}`}
          style={{ textDecoration: "none", display: "flex" }}
        >
          <ListingCard listing={listing} density={density} />
        </Link>
      ))}
    </Grid>
  );
}
