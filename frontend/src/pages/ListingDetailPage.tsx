import {
  Badge,
  Box,
  Button,
  Container,
  Heading,
  HStack,
  SimpleGrid,
  Spinner,
  Text,
  VStack,
} from "@chakra-ui/react";
import {
  Bath,
  BedDouble,
  FileText,
  Footprints,
  Inbox,
  Ruler,
} from "lucide-react";
import { lazy, Suspense, useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  fetchListing,
  fetchListingApplications,
  fetchListingInquiries,
  fetchListingTours,
  type ListingApplication,
  type ListingDetail,
  type ListingInquiry,
  type ListingTour,
  type PagyMeta,
} from "@/api/listings";
import { DataTable } from "@/components/DataTable";
import { HeroSection } from "@/components/HeroSection";
import { MetaStat } from "@/components/MetaStat";
import {
  APPLICATION_COLUMNS,
  INQUIRY_COLUMNS,
  listingTableRowPropsHidden,
  TOUR_COLUMNS,
} from "@/constants/listingDetail";
import { useRole } from "@/hooks/useRole";
import { formatRent } from "@/utils/format";
import { formatDate } from "@/utils/listingDetail";

/** Temporary hero photo until listing images are available from the API. */
const LISTING_DETAIL_HERO_PLACEHOLDER =
  "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=2000&q=80";

const LeadActivitySection = lazy(() =>
  import("@/features/listingDetail/components/LeadActivitySection").then(
    (m) => ({
      default: m.LeadActivitySection,
    }),
  ),
);

export function ListingDetailPage() {
  const { id } = useParams<{ id: string }>();
  const listingId = Number(id);
  const [listing, setListing] = useState<ListingDetail | null>(null);
  const { isAdmin } = useRole();
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const fromQuery = searchParams.get("from");
  const fromState = (location.state as { from?: string } | undefined)?.from;

  const [inquiries, setInquiries] = useState<ListingInquiry[]>([]);
  const [inquiriesPagy, setInquiriesPagy] = useState<PagyMeta>({
    count: 0,
    page: 1,
    pages: 1,
  });
  const [inquiriesPage, setInquiriesPage] = useState(1);

  const [tours, setTours] = useState<ListingTour[]>([]);
  const [toursPagy, setToursPagy] = useState<PagyMeta>({
    count: 0,
    page: 1,
    pages: 1,
  });
  const [toursPage, setToursPage] = useState(1);

  const [applications, setApplications] = useState<ListingApplication[]>([]);
  const [applicationsPagy, setApplicationsPagy] = useState<PagyMeta>({
    count: 0,
    page: 1,
    pages: 1,
  });
  const [applicationsPage, setApplicationsPage] = useState(1);

  const [includeHidden, setIncludeHidden] = useState(false);

  useEffect(() => {
    fetchListing(listingId).then(setListing);
  }, [listingId]);

  useEffect(() => {
    fetchListingInquiries(listingId, inquiriesPage, includeHidden).then(
      (res) => {
        setInquiries(res.data);
        setInquiriesPagy(res.pagy);
      },
    );
  }, [listingId, inquiriesPage, includeHidden]);

  useEffect(() => {
    fetchListingTours(listingId, toursPage, includeHidden).then((res) => {
      setTours(res.data);
      setToursPagy(res.pagy);
    });
  }, [listingId, toursPage, includeHidden]);

  useEffect(() => {
    fetchListingApplications(listingId, applicationsPage, includeHidden).then(
      (res) => {
        setApplications(res.data);
        setApplicationsPagy(res.pagy);
      },
    );
  }, [listingId, applicationsPage, includeHidden]);

  if (!listing) {
    return (
      <Box
        display="flex"
        alignItems="center"
        justifyContent="center"
        minH="400px"
      >
        <Spinner size="xl" />
      </Box>
    );
  }

  return (
    <>
      <HeroSection
        title={listing.address}
        backgroundImage={LISTING_DETAIL_HERO_PLACEHOLDER}
      >
        <HStack>
          <Box>
            <Button
              size="sm"
              variant="outline"
              color="white"
              borderColor="whiteAlpha.400"
              bg="whiteAlpha.200"
              _hover={{ bg: "whiteAlpha.300" }}
              onClick={() => {
                const target = fromQuery || fromState;
                if (target) {
                  navigate(target);
                  return;
                }
                // Fallback: browser history (if direct load, user can still use nav).
                navigate(-1);
              }}
            >
              Back to Listings
            </Button>
          </Box>
        </HStack>
      </HeroSection>

      <Container maxW="6xl" py={{ base: "8", md: "12" }} px="6">
        <VStack gap="10" align="stretch">
          {/* Listing metadata */}
          <SimpleGrid columns={{ base: 2, md: 4 }} gap="4">
            <MetaStat
              label="Beds"
              value={
                <HStack gap="1">
                  <BedDouble size={16} />
                  <Text>{listing.beds}</Text>
                </HStack>
              }
            />
            <MetaStat
              label="Baths"
              value={
                <HStack gap="1">
                  <Bath size={16} />
                  <Text>{listing.baths}</Text>
                </HStack>
              }
            />
            <MetaStat
              label="Sqft"
              value={
                <HStack gap="1">
                  <Ruler size={16} />
                  <Text>{listing.sqft.toLocaleString()}</Text>
                </HStack>
              }
            />
            <MetaStat
              label="Rent"
              value={<Text>{formatRent(listing.market_rent)}/mo</Text>}
            />
          </SimpleGrid>

          <HStack>
            <Badge
              colorPalette={listing.status === "active" ? "green" : "gray"}
              variant="solid"
            >
              {listing.status === "active" ? "On Market" : "Off Market"}
            </Badge>
            {listing.lease_summary.fully_signed_lease && (
              <>
                <Badge colorPalette="green" variant="solid">
                  Leased
                </Badge>
                <Text fontSize="sm" color="fg.muted">
                  Lease:{" "}
                  {formatDate(
                    listing.lease_summary.fully_signed_lease.start_date,
                  )}{" "}
                  –{" "}
                  {formatDate(
                    listing.lease_summary.fully_signed_lease.end_date,
                  )}
                </Text>
              </>
            )}
            {listing.status === "active" && (
              <Text fontSize="sm" color="fg.muted">
                {listing.days_on_market} days on market
              </Text>
            )}
          </HStack>

          {/* Lease summary */}
          {listing.lease_summary.counts.total > 0 && (
            <SimpleGrid columns={{ base: 2, md: 5 }} gap="4">
              <MetaStat
                label="Total Leases"
                value={listing.lease_summary.counts.total}
              />
              <MetaStat
                label="Fully Signed"
                value={listing.lease_summary.counts.fully_signed}
              />
              <MetaStat
                label="Owner Signed"
                value={listing.lease_summary.counts.owner_signed}
              />
              <MetaStat
                label="Draft"
                value={listing.lease_summary.counts.draft}
              />
              <MetaStat
                label="Cancelled"
                value={listing.lease_summary.counts.cancelled}
              />
            </SimpleGrid>
          )}

          {/* Lead Activity Feed */}
          <Suspense
            fallback={
              <Box
                display="flex"
                alignItems="center"
                justifyContent="center"
                minH="240px"
                borderWidth="1px"
                borderColor="border"
                borderRadius="lg"
              >
                <Spinner />
              </Box>
            }
          >
            <LeadActivitySection
              listingId={listingId}
              isAdmin={isAdmin}
              includeHidden={includeHidden}
              onIncludeHiddenChange={(next) => {
                setIncludeHidden(next);
                setInquiriesPage(1);
                setToursPage(1);
                setApplicationsPage(1);
              }}
            />
          </Suspense>

          {/* Inquiries */}
          <VStack align="stretch" gap="3">
            <Heading as="h3" size="md">
              Inquiries
            </Heading>
            <DataTable
              columns={INQUIRY_COLUMNS}
              data={inquiries}
              getRowProps={listingTableRowPropsHidden}
              keyAccessor={(r) => r.id}
              page={inquiriesPagy.page}
              pages={inquiriesPagy.pages}
              onPageChange={setInquiriesPage}
              emptyMessage="No inquiries yet."
              emptyState={{
                icon: Inbox,
                title: "No inquiries yet",
                description:
                  "When prospects message you from listing sites, those inquiries will show up in this table with source, message, and timing.",
              }}
            />
          </VStack>

          {/* Tours */}
          <VStack align="stretch" gap="3">
            <Heading as="h3" size="md">
              Tours
            </Heading>
            <DataTable
              columns={TOUR_COLUMNS}
              data={tours}
              getRowProps={listingTableRowPropsHidden}
              keyAccessor={(r) => r.id}
              page={toursPagy.page}
              pages={toursPagy.pages}
              onPageChange={setToursPage}
              emptyMessage="No tours yet."
              emptyState={{
                icon: Footprints,
                title: "No tours yet",
                description:
                  "Completed or scheduled showings for this listing appear here with date, timezone, and guest ratings.",
              }}
            />
          </VStack>

          {/* Applications */}
          <VStack align="stretch" gap="3">
            <Heading as="h3" size="md">
              Applications
            </Heading>
            <DataTable
              columns={APPLICATION_COLUMNS}
              data={applications}
              getRowProps={listingTableRowPropsHidden}
              keyAccessor={(r) => r.id}
              page={applicationsPagy.page}
              pages={applicationsPagy.pages}
              onPageChange={setApplicationsPage}
              emptyMessage="No applications yet."
              emptyState={{
                icon: FileText,
                title: "No applications yet",
                description:
                  "Submitted rental applications tied to this listing will list here with scores, timestamps, and applicant details.",
              }}
            />
          </VStack>
        </VStack>
      </Container>
    </>
  );
}
