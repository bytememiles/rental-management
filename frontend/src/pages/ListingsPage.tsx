import {
  Badge,
  Box,
  Button,
  Container,
  Grid,
  HStack,
  NativeSelect,
  Text,
  useBreakpointValue,
  VStack,
} from "@chakra-ui/react";
import {
  Bath,
  BedDouble,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  List as ListIcon,
  Ruler,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  fetchListings,
  type Listing,
  type ListingFilters,
  type PagyMeta,
} from "../api/listings";
import { HeroSection } from "../components/HeroSection";
import { PropertyPlaceholder } from "../components/PropertyPlaceholder";
import { useRole } from "../hooks/useRole";
import { formatRent } from "../utils/format";

const STATUS_OPTIONS = [
  { label: "Status: All", value: "" },
  { label: "Status: On Market", value: "active" },
  { label: "Status: Off Market", value: "inactive" },
] as const;

const DAYS_ON_MARKET_OPTIONS = [
  { label: "Days on Market: Any", value: "" },
  { label: "Days on Market: 0\u201315", value: "0-15" },
  { label: "Days on Market: 16\u201330", value: "16-30" },
  { label: "Days on Market: 31\u201345", value: "31-45" },
  { label: "Days on Market: 45+", value: "45+" },
] as const;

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
      setSearchParams((prev) => {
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
  }, [listings, sort]);

  const listingCards = useMemo(
    () =>
      sortedListings.map((listing) => (
        <Link
          key={listing.id}
          to={`/listings/${listing.id}`}
          style={{ textDecoration: "none", display: "flex" }}
        >
          {view === "list" ? (
            <ListingRow listing={listing} density={density ?? "comfortable"} />
          ) : (
            <ListingCard listing={listing} density={density ?? "comfortable"} />
          )}
        </Link>
      )),
    [sortedListings, view, density],
  );

  return (
    <>
      <HeroSection title="Listings">
        <HStack gap="2" wrap="wrap" w="full" align="center">
          <NativeSelect.Root
            size="xs"
            variant="plain"
            css={{
              width: "auto",
              "& select": {
                borderRadius: "lg",
                bg: status ? "teal.500" : "whiteAlpha.200",
                color: "white",
                fontWeight: "medium",
                cursor: "pointer",
                paddingInline: "3",
                paddingInlineEnd: "7",
                _hover: { bg: status ? "teal.600" : "whiteAlpha.300" },
              },
            }}
          >
            <NativeSelect.Field
              value={status}
              onChange={(e) =>
                updateParams({ status: e.target.value, page: "" })
              }
            >
              {STATUS_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </NativeSelect.Field>
            <NativeSelect.Indicator color="white" />
          </NativeSelect.Root>

          <NativeSelect.Root
            size="xs"
            variant="plain"
            css={{
              width: "auto",
              "& select": {
                borderRadius: "lg",
                bg: daysOnMarket ? "teal.500" : "whiteAlpha.200",
                color: "white",
                fontWeight: "medium",
                cursor: "pointer",
                paddingInline: "3",
                paddingInlineEnd: "7",
                _hover: {
                  bg: daysOnMarket ? "teal.600" : "whiteAlpha.300",
                },
              },
            }}
          >
            <NativeSelect.Field
              value={daysOnMarket}
              onChange={(e) =>
                updateParams({ days_on_market: e.target.value, page: "" })
              }
            >
              {DAYS_ON_MARKET_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </NativeSelect.Field>
            <NativeSelect.Indicator color="white" />
          </NativeSelect.Root>

          <NativeSelect.Root
            size="xs"
            variant="plain"
            css={{
              width: "auto",
              "& select": {
                borderRadius: "lg",
                bg: sort ? "teal.500" : "whiteAlpha.200",
                color: "white",
                fontWeight: "medium",
                cursor: "pointer",
                paddingInline: "3",
                paddingInlineEnd: "7",
                _hover: { bg: sort ? "teal.600" : "whiteAlpha.300" },
              },
            }}
          >
            <NativeSelect.Field
              value={sort ?? ""}
              onChange={(e) => updateParams({ sort: e.target.value, page: "" })}
            >
              <option value="">Sort: Default</option>
              <option value="days_on_market_desc">
                Sort: Days on market (high)
              </option>
              <option value="days_on_market_asc">
                Sort: Days on market (low)
              </option>
              <option value="rent_desc">Sort: Rent (high)</option>
              <option value="rent_asc">Sort: Rent (low)</option>
            </NativeSelect.Field>
            <NativeSelect.Indicator color="white" />
          </NativeSelect.Root>

          <HStack gap="1">
            <Button
              size="xs"
              variant={view === "grid" ? "solid" : "subtle"}
              bg={view === "grid" ? "teal.500" : "whiteAlpha.200"}
              color="white"
              onClick={() => updateParams({ view: "grid" })}
              aria-label="Grid view"
            >
              <LayoutGrid size={14} />
            </Button>
            <Button
              size="xs"
              variant={view === "list" ? "solid" : "subtle"}
              bg={view === "list" ? "teal.500" : "whiteAlpha.200"}
              color="white"
              onClick={() => updateParams({ view: "list" })}
              aria-label="List view"
            >
              <ListIcon size={14} />
            </Button>
          </HStack>

          <NativeSelect.Root
            size="xs"
            variant="plain"
            css={{
              width: "auto",
              "& select": {
                borderRadius: "lg",
                bg: density ? "teal.500" : "whiteAlpha.200",
                color: "white",
                fontWeight: "medium",
                cursor: "pointer",
                paddingInline: "3",
                paddingInlineEnd: "7",
                _hover: { bg: density ? "teal.600" : "whiteAlpha.300" },
              },
            }}
          >
            <NativeSelect.Field
              value={density ?? ""}
              onChange={(e) =>
                updateParams({ density: e.target.value, page: "" })
              }
            >
              <option value="">Density: Default</option>
              <option value="comfortable">Density: Comfortable</option>
              <option value="compact">Density: Compact</option>
            </NativeSelect.Field>
            <NativeSelect.Indicator color="white" />
          </NativeSelect.Root>

          <Text fontSize="xs" opacity="0.7" ml="auto">
            {pagy.count} {pagy.count === 1 ? "property" : "properties"}
          </Text>
        </HStack>
      </HeroSection>

      <Container maxW="6xl" py={{ base: "8", md: "12" }} px="6">
        <VStack gap="8" align="stretch">
          {/* Listing grid */}
          {view === "list" ? (
            <VStack gap="4" align="stretch">
              {listingCards}
            </VStack>
          ) : (
            <Grid
              templateColumns={{
                base: "minmax(0, 1fr)",
                md: "repeat(2, minmax(0, 1fr))",
                lg: "repeat(3, minmax(0, 1fr))",
              }}
              gap="6"
            >
              {listingCards}
            </Grid>
          )}

          {/* Pagination */}
          {pagy.pages > 1 && (
            <HStack justify="center" gap="4" pt="2">
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  updateParams({
                    page: page - 1 > 1 ? String(page - 1) : "",
                  })
                }
                disabled={page === 1}
              >
                <ChevronLeft size={16} />
                Previous
              </Button>
              <Text fontSize="sm" color="fg.muted">
                Page {pagy.page} of {pagy.pages}
              </Text>
              <Button
                size="sm"
                variant="outline"
                onClick={() => updateParams({ page: String(page + 1) })}
                disabled={page === pagy.pages}
              >
                Next
                <ChevronRight size={16} />
              </Button>
            </HStack>
          )}
        </VStack>
      </Container>
    </>
  );
}

function formatShortDate(iso: string): string {
  const date = new Date(iso);
  return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
}

function ListingCard({
  listing,
  density,
}: {
  listing: Listing;
  density: "comfortable" | "compact";
}) {
  return (
    <Box
      w="full"
      borderRadius="lg"
      overflow="hidden"
      bg="bg"
      borderWidth="1px"
      borderColor="border"
      transition="box-shadow 0.2s"
      _hover={{ shadow: "md" }}
    >
      <Box position="relative">
        <PropertyPlaceholder />
        <Badge
          position="absolute"
          top="3"
          right="3"
          colorPalette={listing.status === "active" ? "green" : "gray"}
          variant="solid"
          fontSize="xs"
        >
          {listing.status === "active" ? "On Market" : "Off Market"}
        </Badge>
      </Box>

      <Box p={density === "compact" ? "3" : "4"}>
        <Text
          fontWeight="semibold"
          fontSize="sm"
          lineHeight="snug"
          mb="2"
          truncate
        >
          {listing.address}
        </Text>

        <HStack gap="3" mb="3" color="fg.muted" fontSize="xs">
          <HStack gap="1">
            <BedDouble size={14} />
            <Text>{listing.beds} bd</Text>
          </HStack>
          <HStack gap="1">
            <Bath size={14} />
            <Text>{listing.baths} ba</Text>
          </HStack>
          <HStack gap="1">
            <Ruler size={14} />
            <Text>{listing.sqft.toLocaleString()} sqft</Text>
          </HStack>
        </HStack>

        <HStack justify="space-between" align="start">
          <Text fontSize="lg" fontWeight="bold" color="accent.fg">
            {formatRent(listing.market_rent)}
            <Text as="span" fontSize="xs" fontWeight="normal" color="fg.muted">
              /mo
            </Text>
          </Text>
          <VStack gap="0" align="end">
            <Text fontSize="xs" color="fg.subtle" lineHeight="snug">
              {listing.unpublished_at
                ? `${formatShortDate(listing.published_at)} – ${formatShortDate(listing.unpublished_at)}`
                : `Published ${formatShortDate(listing.published_at)}`}
            </Text>
            <Text fontSize="xs" color="fg.subtle" lineHeight="snug">
              {listing.days_on_market}d on market
            </Text>
          </VStack>
        </HStack>
      </Box>
    </Box>
  );
}

function ListingRow({
  listing,
  density,
}: {
  listing: Listing;
  density: "comfortable" | "compact";
}) {
  return (
    <HStack
      w="full"
      borderRadius="lg"
      overflow="hidden"
      bg="bg"
      borderWidth="1px"
      borderColor="border"
      transition="box-shadow 0.2s"
      _hover={{ shadow: "md" }}
      align="stretch"
    >
      <Box w="160px" flexShrink={0} position="relative">
        <PropertyPlaceholder />
        <Badge
          position="absolute"
          top="3"
          right="3"
          colorPalette={listing.status === "active" ? "green" : "gray"}
          variant="solid"
          fontSize="xs"
        >
          {listing.status === "active" ? "On Market" : "Off Market"}
        </Badge>
      </Box>

      <Box p={density === "compact" ? "3" : "4"} flex="1" minW={0}>
        <HStack justify="space-between" align="start" gap="4">
          <Box minW={0}>
            <Text
              fontWeight="semibold"
              fontSize="sm"
              lineHeight="snug"
              truncate
            >
              {listing.address}
            </Text>
            <HStack gap="3" mt="2" color="fg.muted" fontSize="xs" wrap="wrap">
              <HStack gap="1">
                <BedDouble size={14} />
                <Text>{listing.beds} bd</Text>
              </HStack>
              <HStack gap="1">
                <Bath size={14} />
                <Text>{listing.baths} ba</Text>
              </HStack>
              <HStack gap="1">
                <Ruler size={14} />
                <Text>{listing.sqft.toLocaleString()} sqft</Text>
              </HStack>
              <Text>{listing.days_on_market}d on market</Text>
            </HStack>
          </Box>

          <VStack align="end" gap="0">
            <Text fontSize="lg" fontWeight="bold" color="accent.fg">
              {formatRent(listing.market_rent)}
              <Text
                as="span"
                fontSize="xs"
                fontWeight="normal"
                color="fg.muted"
              >
                /mo
              </Text>
            </Text>
            <Text fontSize="xs" color="fg.subtle" lineHeight="snug">
              {listing.unpublished_at
                ? `${formatShortDate(listing.published_at)} – ${formatShortDate(
                    listing.unpublished_at,
                  )}`
                : `Published ${formatShortDate(listing.published_at)}`}
            </Text>
          </VStack>
        </HStack>
      </Box>
    </HStack>
  );
}
