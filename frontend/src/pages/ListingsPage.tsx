import {
  Box,
  Container,
  Spinner,
  useBreakpointValue,
  VStack,
} from "@chakra-ui/react";
import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useSearchParams } from "react-router-dom";
import {
  fetchListings,
  type Listing,
  type ListingFilters,
  type PagyMeta,
} from "../api/listings";
import { HeroSection } from "../components/HeroSection";
import { PaginationControls } from "../components/PaginationControls";
import { ListingsControls } from "../features/listings/components/ListingsControls";
import { type ListingSort, sortListings } from "../features/listings/utils";
import { useRole } from "../hooks/useRole";

const ListingsResults = lazy(() =>
  import("../features/listings/components/ListingsResults").then((m) => ({
    default: m.ListingsResults,
  })),
);

export function ListingsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [listings, setListings] = useState<Listing[]>([]);
  const [pagy, setPagy] = useState<PagyMeta>({ count: 0, page: 1, pages: 1 });
  const { isAdmin } = useRole();

  const defaultView = useBreakpointValue<"grid" | "list">({
    base: "list",
    md: isAdmin ? "list" : "grid",
  });

  const status = searchParams.get("status") ?? "";
  const daysOnMarket = searchParams.get("days_on_market") ?? "";
  const page = Number(searchParams.get("page")) || 1;
  const view = (searchParams.get("view") as "grid" | "list" | null) ?? null;
  const density =
    (searchParams.get("density") as "comfortable" | "compact" | null) ?? null;
  const sort =
    (searchParams.get("sort") as
      | "days_on_market_desc"
      | "days_on_market_asc"
      | "rent_desc"
      | "rent_asc"
      | null) ?? null;

  const updateParams = useCallback(
    (updates: Record<string, string>) => {
      setSearchParams((prev: URLSearchParams) => {
        // `prev` is a URLSearchParams instance provided by react-router.
        const next = new URLSearchParams(prev);
        for (const [key, value] of Object.entries(updates)) {
          if (value) {
            next.set(key, value);
          } else {
            next.delete(key);
          }
        }
        return next;
      });
    },
    [setSearchParams],
  );

  useEffect(() => {
    const filters: ListingFilters = {};
    if (status) filters.status = status;
    if (daysOnMarket) filters.days_on_market = daysOnMarket;
    if (page > 1) filters.page = page;

    fetchListings(filters).then((response) => {
      setListings(response.data);
      setPagy(response.pagy);
    });
  }, [status, daysOnMarket, page]);

  useEffect(() => {
    if (!defaultView) return;
    if (!view) updateParams({ view: defaultView });
    if (!density)
      updateParams({ density: isAdmin ? "compact" : "comfortable" });
  }, [defaultView, view, density, isAdmin, updateParams]);

  const sortedListings = useMemo(() => {
    return sortListings(listings, sort as ListingSort | null);
  }, [listings, sort]);

  return (
    <>
      <HeroSection title="Listings">
        <ListingsControls
          status={status}
          daysOnMarket={daysOnMarket}
          sort={sort ?? ""}
          density={density ?? ""}
          view={(view ?? defaultView ?? "grid") as "grid" | "list"}
          pagy={pagy}
          onChangeStatus={(next) => updateParams({ status: next, page: "" })}
          onChangeDaysOnMarket={(next) =>
            updateParams({ days_on_market: next, page: "" })
          }
          onChangeSort={(next) => updateParams({ sort: next, page: "" })}
          onChangeDensity={(next) => updateParams({ density: next, page: "" })}
          onChangeView={(next) => updateParams({ view: next })}
        />
      </HeroSection>

      <Container maxW="6xl" py={{ base: "8", md: "12" }} px="6">
        <VStack gap="8" align="stretch">
          {/* Listing grid */}
          <Suspense
            fallback={
              <Box
                display="flex"
                alignItems="center"
                justifyContent="center"
                minH="200px"
              >
                <Spinner />
              </Box>
            }
          >
            <ListingsResults
              listings={sortedListings}
              view={(view ?? defaultView ?? "grid") as "grid" | "list"}
              density={(density ?? "comfortable") as "comfortable" | "compact"}
            />
          </Suspense>

          {/* Pagination */}
          {pagy.pages > 1 && (
            <PaginationControls
              page={page}
              pages={pagy.pages}
              onPageChange={(next) =>
                updateParams({ page: next > 1 ? String(next) : "" })
              }
            />
          )}
        </VStack>
      </Container>
    </>
  );
}
