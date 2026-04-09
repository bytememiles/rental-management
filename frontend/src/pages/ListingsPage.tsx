import {
  Box,
  Button,
  Container,
  IconButton,
  Spinner,
  useBreakpointValue,
  VStack,
} from "@chakra-ui/react";
import { SlidersHorizontal } from "lucide-react";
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
import { AdvancedSearchDrawer } from "../features/listings/advancedSearch/AdvancedSearchDrawer";
import type {
  ListingAdvancedFilterCondition,
  ListingsAdvancedSearchState,
} from "../features/listings/advancedSearch/types";
import { ListingsControls } from "../features/listings/components/ListingsControls";
import { type ListingSort, sortListings } from "../features/listings/utils";
import { useRole } from "../hooks/useRole";
import {
  buildAdvancedFiltersQueryParams,
  buildLocationQueryParams,
  parseAdvancedFiltersFromSearchParams,
  removeAdvancedFiltersQueryParams,
} from "../utils/queryParams";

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
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [showFloatingAdvanced, setShowFloatingAdvanced] = useState(false);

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

  const locationQuery = searchParams.get("location_query") ?? "";
  const radiusMiles = searchParams.get("radius_miles") ?? "";
  const centerLat = searchParams.get("center_lat") ?? "";
  const centerLng = searchParams.get("center_lng") ?? "";
  const searchKey = searchParams.toString();
  const parsedConditions = useMemo(
    () => parseAdvancedFiltersFromSearchParams(new URLSearchParams(searchKey)),
    [searchKey],
  );

  const [advancedState, setAdvancedState] =
    useState<ListingsAdvancedSearchState>(() => ({
      conditions: parsedConditions,
      location: {
        locationQuery,
        useRadius: Boolean(radiusMiles || centerLat || centerLng),
        radiusMiles,
        centerLat,
        centerLng,
      },
    }));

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

  const openAdvanced = useCallback(() => {
    // Keep drawer state in sync with URL-derived state when opening.
    setAdvancedState({
      conditions: parsedConditions,
      location: {
        locationQuery,
        useRadius: Boolean(radiusMiles || centerLat || centerLng),
        radiusMiles,
        centerLat,
        centerLng,
      },
    });
    setAdvancedOpen(true);
  }, [centerLat, centerLng, locationQuery, parsedConditions, radiusMiles]);

  useEffect(() => {
    const filters: ListingFilters = {};
    if (status) filters.status = status;
    if (daysOnMarket) filters.days_on_market = daysOnMarket;
    if (page > 1) filters.page = page;
    if (locationQuery) filters.location_query = locationQuery;
    if (radiusMiles) filters.radius_miles = radiusMiles;
    if (centerLat) filters.center_lat = centerLat;
    if (centerLng) filters.center_lng = centerLng;
    Object.assign(filters, buildAdvancedFiltersQueryParams(parsedConditions));

    fetchListings(filters).then((response) => {
      setListings(response.data);
      setPagy(response.pagy);
    });
  }, [
    status,
    daysOnMarket,
    page,
    locationQuery,
    radiusMiles,
    centerLat,
    centerLng,
    parsedConditions,
  ]);

  useEffect(() => {
    const onScroll = () => {
      // Show after user scrolls past the hero controls area.
      setShowFloatingAdvanced(window.scrollY > 260);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
        <VStack w="full" align="stretch" gap="3">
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
            onChangeDensity={(next) =>
              updateParams({ density: next, page: "" })
            }
            onChangeView={(next) => updateParams({ view: next })}
          />

          <Box display="flex" justifyContent="flex-end">
            <Box>
              <Button
                size="sm"
                variant="outline"
                color="white"
                borderColor="whiteAlpha.400"
                bg="whiteAlpha.200"
                _hover={{ bg: "whiteAlpha.300" }}
                onClick={openAdvanced}
              >
                Advanced filters
              </Button>
            </Box>
          </Box>
        </VStack>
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

      <AdvancedSearchDrawer
        open={advancedOpen}
        state={advancedState}
        onChange={setAdvancedState}
        onClose={() => setAdvancedOpen(false)}
        onClear={() => {
          setAdvancedState({
            conditions: [],
            location: {
              locationQuery: "",
              useRadius: false,
              radiusMiles: "",
              centerLat: "",
              centerLng: "",
            },
          });

          setSearchParams((prev: URLSearchParams) => {
            let next = new URLSearchParams(prev);
            next = removeAdvancedFiltersQueryParams(next);
            next.delete("location_query");
            next.delete("radius_miles");
            next.delete("center_lat");
            next.delete("center_lng");
            next.delete("page");
            return next;
          });
          setAdvancedOpen(false);
        }}
        onApply={() => {
          setSearchParams((prev: URLSearchParams) => {
            let next = new URLSearchParams(prev);
            next = removeAdvancedFiltersQueryParams(next);
            next.delete("location_query");
            next.delete("radius_miles");
            next.delete("center_lat");
            next.delete("center_lng");

            const condParams = buildAdvancedFiltersQueryParams(
              advancedState.conditions.filter(
                (c: ListingAdvancedFilterCondition) =>
                  c.field !== "" && c.op !== "" && c.value.trim() !== "",
              ),
            );
            for (const [k, v] of Object.entries(condParams)) next.set(k, v);

            const locParams = buildLocationQueryParams(advancedState.location);
            for (const [k, v] of Object.entries(locParams)) next.set(k, v);

            next.delete("page");
            return next;
          });
          setAdvancedOpen(false);
        }}
      />

      {/* Floating CTA (shows when scrolling down) */}
      {showFloatingAdvanced && !advancedOpen && (
        <Box
          position="fixed"
          right={{ base: "16px", md: "24px" }}
          bottom={{ base: "16px", md: "24px" }}
          zIndex="30"
        >
          <IconButton
            aria-label="Advanced filters"
            title="Advanced filters"
            size="lg"
            colorPalette="green"
            variant="solid"
            boxShadow="lg"
            onClick={openAdvanced}
          >
            <SlidersHorizontal size={18} />
          </IconButton>
        </Box>
      )}
    </>
  );
}
