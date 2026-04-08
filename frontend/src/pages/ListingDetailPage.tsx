import {
  Badge,
  Box,
  Container,
  Heading,
  HStack,
  SimpleGrid,
  Spinner,
  Text,
  VStack,
} from "@chakra-ui/react";
import { Bath, BedDouble, Ruler } from "lucide-react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  fetchListing,
  fetchListingApplications,
  fetchListingInquiries,
  fetchListingTours,
  type ListingDetail,
  type ListingApplication,
  type ListingInquiry,
  type ListingTour,
  type PagyMeta,
} from "../api/listings";
import { type Column, DataTable } from "../components/DataTable";
import { HeroSection } from "../components/HeroSection";
import { formatRent } from "../utils/format";

const INQUIRY_COLUMNS: Column<ListingInquiry>[] = [
  { header: "Email", accessor: (r) => r.email },
  {
    header: "Date",
    accessor: (r) =>
      new Date(r.inquiry_at).toLocaleString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
      }),
  },
  { header: "Source", accessor: (r) => r.source },
  { header: "Move-in", accessor: (r) => r.desired_move_in ?? "—" },
  { header: "Lease", accessor: (r) => r.lease_length ?? "—" },
];

const TOUR_COLUMNS: Column<ListingTour>[] = [
  { header: "Email", accessor: (r) => r.email },
  {
    header: "Date",
    accessor: (r) => new Date(r.tour_at).toLocaleDateString(),
  },
  { header: "Rating (1–5)", accessor: (r) => r.rating ?? "—" },
];

const APPLICATION_COLUMNS: Column<ListingApplication>[] = [
  { header: "Application ID", accessor: (r) => r.application_identifier },
  {
    header: "Applicant Emails",
    accessor: (r) => (
      <Text whiteSpace="normal">
        {r.emails.map((email, i) => (
          <span key={email}>
            {email}
            {i < r.emails.length - 1 && <br />}
          </span>
        ))}
      </Text>
    ),
  },
  {
    header: "Submitted",
    accessor: (r) => new Date(r.submitted_at).toLocaleDateString(),
  },
  { header: "Score", accessor: (r) => r.application_score ?? "—" },
];

function formatDate(dateStr: string): string {
  return new Date(`${dateStr}T00:00:00`).toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function ListingDetailPage() {
  const { id } = useParams<{ id: string }>();
  const listingId = Number(id);
  const [listing, setListing] = useState<ListingDetail | null>(null);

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

  useEffect(() => {
    fetchListing(listingId).then(setListing);
  }, [listingId]);

  useEffect(() => {
    fetchListingInquiries(listingId, inquiriesPage).then((res) => {
      setInquiries(res.data);
      setInquiriesPagy(res.pagy);
    });
  }, [listingId, inquiriesPage]);

  useEffect(() => {
    fetchListingTours(listingId, toursPage).then((res) => {
      setTours(res.data);
      setToursPagy(res.pagy);
    });
  }, [listingId, toursPage]);

  useEffect(() => {
    fetchListingApplications(listingId, applicationsPage).then((res) => {
      setApplications(res.data);
      setApplicationsPagy(res.pagy);
    });
  }, [listingId, applicationsPage]);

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
      <HeroSection title={listing.address} />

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

          {/* Inquiries */}
          <VStack align="stretch" gap="3">
            <Heading as="h3" size="md">
              Inquiries
            </Heading>
            <DataTable
              columns={INQUIRY_COLUMNS}
              data={inquiries}
              keyAccessor={(r) => r.id}
              page={inquiriesPagy.page}
              pages={inquiriesPagy.pages}
              onPageChange={setInquiriesPage}
              emptyMessage="No inquiries yet."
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
              keyAccessor={(r) => r.id}
              page={toursPagy.page}
              pages={toursPagy.pages}
              onPageChange={setToursPage}
              emptyMessage="No tours yet."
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
              keyAccessor={(r) => r.id}
              page={applicationsPagy.page}
              pages={applicationsPagy.pages}
              onPageChange={setApplicationsPage}
              emptyMessage="No applications yet."
            />
          </VStack>
        </VStack>
      </Container>
    </>
  );
}

function MetaStat({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <Box p="4" borderWidth="1px" borderRadius="md" borderColor="border">
      <Text fontSize="xs" color="fg.muted" mb="1">
        {label}
      </Text>
      <Box fontWeight="semibold">{value}</Box>
    </Box>
  );
}
