import {
  Badge,
  Box,
  Button,
  Checkbox,
  Container,
  Field,
  Heading,
  HStack,
  Input,
  SimpleGrid,
  Spinner,
  Text,
  VStack,
} from "@chakra-ui/react";
import { Bath, BedDouble, Ruler } from "lucide-react";
import { type ChangeEvent, type ReactNode, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  fetchLeadTimeline,
  fetchListing,
  fetchListingApplications,
  fetchListingInquiries,
  fetchListingLeads,
  fetchListingTours,
  type LeadTimelineItem,
  type ListingApplication,
  type ListingDetail,
  type ListingInquiry,
  type ListingLead,
  type ListingTour,
  type PagyMeta,
  setListingApplicationHidden,
  setListingInquiryHidden,
  setListingTourHidden,
} from "../api/listings";
import { type Column, DataTable } from "../components/DataTable";
import { HeroSection } from "../components/HeroSection";
import { useRole } from "../hooks/useRole";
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
  const { isAdmin } = useRole();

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
  const [leadSearch, setLeadSearch] = useState("");
  const [leads, setLeads] = useState<ListingLead[]>([]);
  const [leadsPagy, setLeadsPagy] = useState<PagyMeta>({
    count: 0,
    page: 1,
    pages: 1,
  });
  const [leadsPage, setLeadsPage] = useState(1);
  const [selectedLeadEmail, setSelectedLeadEmail] = useState<string | null>(
    null,
  );
  const [timeline, setTimeline] = useState<LeadTimelineItem[]>([]);
  const [timelinePagy, setTimelinePagy] = useState<PagyMeta>({
    count: 0,
    page: 1,
    pages: 1,
  });
  const [timelinePage, setTimelinePage] = useState(1);
  const [isLoadingTimeline, setIsLoadingTimeline] = useState(false);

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

  useEffect(() => {
    fetchListingLeads(listingId, leadsPage, includeHidden).then((res) => {
      setLeads(res.data);
      setLeadsPagy(res.pagy);
    });
  }, [listingId, leadsPage, includeHidden]);

  useEffect(() => {
    if (!selectedLeadEmail) return;
    setIsLoadingTimeline(true);
    fetchLeadTimeline(listingId, selectedLeadEmail, timelinePage, includeHidden)
      .then((res) => {
        setTimeline(res.data);
        setTimelinePagy(res.pagy);
      })
      .finally(() => setIsLoadingTimeline(false));
  }, [listingId, selectedLeadEmail, timelinePage, includeHidden]);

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

          {/* Lead Activity Feed */}
          <VStack align="stretch" gap="4">
            <HStack justify="space-between" align="start" wrap="wrap">
              <Box>
                <Heading as="h3" size="md">
                  Lead activity
                </Heading>
                <Text fontSize="sm" color="fg.muted">
                  A unified view of inquiries, tours, and applications grouped
                  by person.
                </Text>
              </Box>

              <HStack gap="3">
                {isAdmin && (
                  <Checkbox.Root
                    checked={includeHidden}
                    onCheckedChange={(e: {
                      checked: boolean | "indeterminate";
                    }) => {
                      setIncludeHidden(!!e.checked);
                      setLeadsPage(1);
                      setTimelinePage(1);
                    }}
                    size="sm"
                  >
                    <Checkbox.HiddenInput />
                    <Checkbox.Control />
                    <Checkbox.Label fontSize="sm" color="fg.muted">
                      Show hidden
                    </Checkbox.Label>
                  </Checkbox.Root>
                )}
              </HStack>
            </HStack>

            <Field.Root>
              <Field.Label fontSize="sm" fontWeight="medium" color="fg">
                Search
              </Field.Label>
              <Input
                size="md"
                placeholder="Search by email"
                value={leadSearch}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  setLeadSearch(e.target.value)
                }
              />
            </Field.Root>

            <SimpleGrid columns={{ base: 1, lg: 2 }} gap="6" alignItems="start">
              <VStack align="stretch" gap="3">
                {leads
                  .filter((l) =>
                    leadSearch.trim()
                      ? l.email
                          .toLowerCase()
                          .includes(leadSearch.trim().toLowerCase())
                      : true,
                  )
                  .map((lead) => (
                    <Box
                      key={lead.email}
                      p="4"
                      borderWidth="1px"
                      borderColor="border"
                      borderRadius="lg"
                      bg={selectedLeadEmail === lead.email ? "bg.subtle" : "bg"}
                      cursor="pointer"
                      onClick={() => {
                        setSelectedLeadEmail(lead.email);
                        setTimelinePage(1);
                      }}
                      _hover={{ bg: "bg.subtle" }}
                    >
                      <HStack justify="space-between" align="start">
                        <Box>
                          <Text fontWeight="semibold" fontSize="sm">
                            {lead.email}
                          </Text>
                          <Text fontSize="xs" color="fg.muted">
                            Last activity:{" "}
                            {new Date(lead.last_activity_at).toLocaleString()}
                          </Text>
                        </Box>
                        <Badge
                          variant="solid"
                          colorPalette={
                            lead.stage === "application"
                              ? "purple"
                              : lead.stage === "tour"
                                ? "blue"
                                : "gray"
                          }
                        >
                          {lead.stage}
                        </Badge>
                      </HStack>

                      <HStack
                        mt="3"
                        gap="3"
                        wrap="wrap"
                        fontSize="xs"
                        color="fg.muted"
                      >
                        <Text>Inquiries: {lead.inquiries_count}</Text>
                        <Text>Tours: {lead.tours_count}</Text>
                        <Text>Applications: {lead.applications_count}</Text>
                      </HStack>
                    </Box>
                  ))}

                {leadsPagy.pages > 1 && (
                  <HStack justify="center" gap="3" pt="2">
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={leadsPage === 1}
                      onClick={() => setLeadsPage((p) => Math.max(1, p - 1))}
                    >
                      Previous
                    </Button>
                    <Text fontSize="sm" color="fg.muted">
                      Page {leadsPagy.page} of {leadsPagy.pages}
                    </Text>
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={leadsPage === leadsPagy.pages}
                      onClick={() => setLeadsPage((p) => p + 1)}
                    >
                      Next
                    </Button>
                  </HStack>
                )}
              </VStack>

              <Box
                borderWidth="1px"
                borderColor="border"
                borderRadius="lg"
                bg="bg"
                p="4"
                minH="200px"
              >
                {!selectedLeadEmail ? (
                  <Text fontSize="sm" color="fg.muted">
                    Select a lead to view their full activity history.
                  </Text>
                ) : (
                  <VStack align="stretch" gap="4">
                    <Box>
                      <Heading as="h4" size="sm" mb="1">
                        {selectedLeadEmail}
                      </Heading>
                      <Text fontSize="xs" color="fg.muted">
                        Unified timeline (newest first)
                      </Text>
                    </Box>

                    {isLoadingTimeline ? (
                      <HStack py="6" justify="center">
                        <Spinner size="md" />
                      </HStack>
                    ) : (
                      <VStack align="stretch" gap="3">
                        {timeline.map((item) => (
                          <Box
                            key={`${item.activity_type}-${item.activity_id}`}
                            p="3"
                            borderWidth="1px"
                            borderColor="border"
                            borderRadius="md"
                            bg={item.hidden_at ? "bg.subtle" : "bg"}
                          >
                            <HStack justify="space-between" align="start">
                              <Box>
                                <HStack gap="2">
                                  <Badge variant="subtle">
                                    {item.activity_type}
                                  </Badge>
                                  {item.hidden_at && (
                                    <Badge variant="solid" colorPalette="gray">
                                      Hidden
                                    </Badge>
                                  )}
                                </HStack>
                                <Text fontSize="xs" color="fg.muted" mt="1">
                                  {new Date(item.occurred_at).toLocaleString()}
                                </Text>
                                {item.activity_type === "inquiry" && (
                                  <Text
                                    fontSize="sm"
                                    mt="2"
                                    whiteSpace="pre-wrap"
                                  >
                                    {item.message ?? "—"}
                                  </Text>
                                )}
                                {item.activity_type === "tour" && (
                                  <Text fontSize="sm" mt="2">
                                    Rating: {item.rating ?? "—"}
                                  </Text>
                                )}
                                {item.activity_type === "application" && (
                                  <Text fontSize="sm" mt="2">
                                    {item.application_identifier} · Score{" "}
                                    {item.application_score ?? "—"}
                                  </Text>
                                )}
                              </Box>

                              <Button
                                size="xs"
                                variant="outline"
                                onClick={async () => {
                                  const nextHidden = !item.hidden_at;
                                  if (item.activity_type === "inquiry") {
                                    await setListingInquiryHidden(
                                      listingId,
                                      item.activity_id,
                                      nextHidden,
                                    );
                                  } else if (item.activity_type === "tour") {
                                    await setListingTourHidden(
                                      listingId,
                                      item.activity_id,
                                      nextHidden,
                                    );
                                  } else {
                                    await setListingApplicationHidden(
                                      listingId,
                                      item.activity_id,
                                      nextHidden,
                                    );
                                  }

                                  // Refresh both surfaces to reflect the new hidden state.
                                  await Promise.all([
                                    fetchListingLeads(
                                      listingId,
                                      leadsPage,
                                      includeHidden,
                                    ).then((res) => {
                                      setLeads(res.data);
                                      setLeadsPagy(res.pagy);
                                    }),
                                    selectedLeadEmail
                                      ? fetchLeadTimeline(
                                          listingId,
                                          selectedLeadEmail,
                                          timelinePage,
                                          includeHidden,
                                        ).then((res) => {
                                          setTimeline(res.data);
                                          setTimelinePagy(res.pagy);
                                        })
                                      : Promise.resolve(),
                                  ]);
                                }}
                              >
                                {item.hidden_at ? "Unhide" : "Hide"}
                              </Button>
                            </HStack>
                          </Box>
                        ))}

                        {timelinePagy.pages > 1 && (
                          <HStack justify="center" gap="3" pt="2">
                            <Button
                              size="sm"
                              variant="outline"
                              disabled={timelinePage === 1}
                              onClick={() =>
                                setTimelinePage((p) => Math.max(1, p - 1))
                              }
                            >
                              Previous
                            </Button>
                            <Text fontSize="sm" color="fg.muted">
                              Page {timelinePagy.page} of {timelinePagy.pages}
                            </Text>
                            <Button
                              size="sm"
                              variant="outline"
                              disabled={timelinePage === timelinePagy.pages}
                              onClick={() => setTimelinePage((p) => p + 1)}
                            >
                              Next
                            </Button>
                          </HStack>
                        )}
                      </VStack>
                    )}
                  </VStack>
                )}
              </Box>
            </SimpleGrid>
          </VStack>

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

function MetaStat({ label, value }: { label: string; value: ReactNode }) {
  return (
    <Box p="4" borderWidth="1px" borderRadius="md" borderColor="border">
      <Text fontSize="xs" color="fg.muted" mb="1">
        {label}
      </Text>
      <Box fontWeight="semibold">{value}</Box>
    </Box>
  );
}
