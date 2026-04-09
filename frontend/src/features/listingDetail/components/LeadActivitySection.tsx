import {
  Badge,
  Box,
  Button,
  Checkbox,
  Field,
  Flex,
  Heading,
  HStack,
  Input,
  SimpleGrid,
  Spinner,
  Text,
  useBreakpointValue,
  VStack,
} from "@chakra-ui/react";
import { CalendarDays, ChevronLeft, Users } from "lucide-react";
import {
  type ChangeEvent,
  type UIEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  fetchLeadTimeline,
  fetchListingLeads,
  type LeadTimelineItem,
  type ListingLead,
  type PagyMeta,
  setListingApplicationHidden,
  setListingInquiryHidden,
  setListingTourHidden,
} from "@/api/listings";
import {
  EmptyStatePanel,
  LEAD_ACTIVITY_EMPTY_MIN_H,
} from "@/components/EmptyStatePanel";
import { LeadActivityFunnelStages } from "./LeadActivityFunnelStages";
import { LeadFunnelProgress } from "./LeadFunnelProgress";

export function LeadActivitySection({
  listingId,
  isAdmin,
  includeHidden,
  onIncludeHiddenChange,
}: {
  listingId: number;
  isAdmin: boolean;
  includeHidden: boolean;
  onIncludeHiddenChange: (next: boolean) => void;
}) {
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

  const useSwipeLayout =
    useBreakpointValue({ base: true, md: true, lg: false }) ?? false;
  const mobileSwipeRef = useRef<HTMLDivElement | null>(null);
  const [mobileSwipePanel, setMobileSwipePanel] = useState<0 | 1>(0);

  const filteredLeads = useMemo(() => {
    const q = leadSearch.trim().toLowerCase();
    if (!q) return leads;
    return leads.filter((l) => l.email.toLowerCase().includes(q));
  }, [leads, leadSearch]);

  useEffect(() => {
    fetchListingLeads(listingId, leadsPage, includeHidden).then((res) => {
      setLeads(res.data);
      setLeadsPagy(res.pagy);
    });
  }, [listingId, leadsPage, includeHidden]);

  useEffect(() => {
    // Default selection: pick the first visible lead if none selected.
    if (selectedLeadEmail) {
      const stillVisible = filteredLeads.some(
        (l) => l.email === selectedLeadEmail,
      );
      if (!stillVisible) {
        setSelectedLeadEmail(null);
        setTimeline([]);
        setTimelinePagy({ count: 0, page: 1, pages: 1 });
      }
      return;
    }

    if (filteredLeads.length > 0) {
      setSelectedLeadEmail(filteredLeads[0].email);
      setTimelinePage(1);
    } else {
      setTimeline([]);
      setTimelinePagy({ count: 0, page: 1, pages: 1 });
    }
  }, [filteredLeads, selectedLeadEmail]);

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

  const scrollMobileToPanel = useCallback((panel: 0 | 1) => {
    const el = mobileSwipeRef.current;
    if (!el) return;
    const w = el.clientWidth;
    el.scrollTo({ left: panel * w, behavior: "smooth" });
    setMobileSwipePanel(panel);
  }, []);

  const onMobileSwipeScroll = useCallback((e: UIEvent<HTMLDivElement>) => {
    const t = e.currentTarget;
    const w = t.clientWidth;
    if (w <= 0) return;
    setMobileSwipePanel(t.scrollLeft >= w * 0.5 ? 1 : 0);
  }, []);

  const handleLeadCardClick = useCallback((email: string) => {
    setSelectedLeadEmail(email);
    setTimelinePage(1);
    requestAnimationFrame(() => {
      const el = mobileSwipeRef.current;
      if (el && el.scrollWidth > el.clientWidth + 1) {
        el.scrollTo({ left: el.clientWidth, behavior: "smooth" });
        setMobileSwipePanel(1);
      }
    });
  }, []);

  function activityColors(activityType: LeadTimelineItem["activity_type"]) {
    switch (activityType) {
      case "application":
        return { palette: "purple", border: "purple.500" };
      case "tour":
        return { palette: "blue", border: "blue.500" };
      default:
        return { palette: "gray", border: "gray.500" };
    }
  }

  const leadListColumn = (
    <VStack align="stretch" gap="3">
      {filteredLeads.map((lead) => (
        <Box
          key={lead.email}
          p="4"
          borderWidth="1px"
          borderColor="border"
          borderRadius="lg"
          bg={selectedLeadEmail === lead.email ? "bg.subtle" : "bg"}
          cursor="pointer"
          onClick={() => handleLeadCardClick(lead.email)}
          _hover={{ bg: "bg.subtle" }}
        >
          <HStack justify="space-between" align="start">
            <Box minW="0">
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
              flexShrink={0}
              colorPalette={
                lead.stage === "application"
                  ? "purple"
                  : lead.stage === "tour"
                    ? "blue"
                    : "gray"
              }
            >
              Latest: {lead.stage}
            </Badge>
          </HStack>

          <LeadFunnelProgress lead={lead} />

          <HStack mt="2" gap="3" wrap="wrap" fontSize="xs" color="fg.muted">
            <Text>Inquiries: {lead.inquiries_count}</Text>
            <Text>Tours: {lead.tours_count}</Text>
            <Text>Applications: {lead.applications_count}</Text>
          </HStack>
        </Box>
      ))}

      {filteredLeads.length === 0 && (
        <Box
          borderWidth="1px"
          borderColor="border"
          borderRadius="lg"
          bg="bg.subtle"
          minH={useSwipeLayout ? "200px" : LEAD_ACTIVITY_EMPTY_MIN_H}
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <EmptyStatePanel
            icon={Users}
            title="No leads yet"
            description="When someone inquires, tours, or applies, they’ll show up here as a person you can open to see their timeline."
          />
        </Box>
      )}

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
  );

  const detailColumn = (
    <Box
      borderWidth="1px"
      borderColor="border"
      borderRadius="lg"
      bg={!selectedLeadEmail ? "bg.subtle" : "bg"}
      minH={useSwipeLayout ? "min(70vh, 560px)" : LEAD_ACTIVITY_EMPTY_MIN_H}
      display="flex"
      flexDirection="column"
      h={useSwipeLayout ? "full" : undefined}
    >
      {!selectedLeadEmail ? (
        <Flex flex="1" align="center" justify="center">
          <EmptyStatePanel
            icon={CalendarDays}
            title="No activity to display"
            description={
              useSwipeLayout
                ? "Select a lead on the first screen, or swipe left to see the list."
                : "Select a lead on the left to see their inquiries, tours, and applications. If the list is empty, add funnel data in development or clear the email search."
            }
          />
        </Flex>
      ) : (
        <VStack align="stretch" gap="4" p="4" flex="1" w="full">
          <Box>
            <HStack align="center" gap="2" mb="1" flexWrap="wrap">
              {useSwipeLayout && (
                <Button
                  variant="ghost"
                  size="sm"
                  flexShrink={0}
                  px="2"
                  onClick={() => scrollMobileToPanel(0)}
                  aria-label="Back to leads list"
                >
                  <ChevronLeft size={18} aria-hidden />
                  <Text ml="1">Leads</Text>
                </Button>
              )}
              <Heading as="h4" size="sm" flex="1" minW="0">
                {selectedLeadEmail}
              </Heading>
            </HStack>
            <Text fontSize="xs" color="fg.muted">
              Funnel view — newest first within each stage.
            </Text>
          </Box>

          {isLoadingTimeline ? (
            <HStack py="6" justify="center">
              <Spinner size="md" />
            </HStack>
          ) : (
            <VStack align="stretch" gap="3">
              {timeline.length === 0 && (
                <Box
                  borderWidth="1px"
                  borderStyle="dashed"
                  borderColor="border"
                  borderRadius="lg"
                  bg="bg"
                >
                  <EmptyStatePanel
                    icon={CalendarDays}
                    title="No timeline events"
                    description="Nothing on this page for this lead. Hidden activity is excluded unless an admin turns on “Show hidden.” Or pick another lead."
                    compact
                  />
                </Box>
              )}
              {timeline.length > 0 && (
                <LeadActivityFunnelStages
                  timeline={timeline}
                  renderActivityCard={(item) => {
                    const colors = activityColors(item.activity_type);

                    return (
                      <Box
                        p="3"
                        borderWidth="1px"
                        borderColor="border"
                        borderRadius="md"
                        bg={item.hidden_at ? "bg.subtle" : "bg"}
                        borderLeftWidth="4px"
                        borderLeftColor={colors.border}
                      >
                        <HStack justify="space-between" align="start" gap="3">
                          <Box minW="0">
                            <HStack gap="2" wrap="wrap">
                              <Badge
                                variant="subtle"
                                colorPalette={colors.palette}
                              >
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
                              {item.activity_type === "inquiry" &&
                                item.source && <> · {item.source}</>}
                            </Text>
                            {item.activity_type === "inquiry" && (
                              <Text fontSize="sm" mt="2" whiteSpace="pre-wrap">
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

                          {isAdmin && (
                            <Button
                              size="xs"
                              variant="outline"
                              flexShrink={0}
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
                          )}
                        </HStack>
                      </Box>
                    );
                  }}
                />
              )}

              {timeline.length > 0 && timelinePagy.pages > 1 && (
                <HStack justify="center" gap="3" pt="2">
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={timelinePage === 1}
                    onClick={() => setTimelinePage((p) => Math.max(1, p - 1))}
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
  );

  return (
    <VStack align="stretch" gap="4">
      <HStack justify="space-between" align="start" wrap="wrap">
        <Box>
          <Heading as="h3" size="md">
            Lead activity
          </Heading>
          <Text fontSize="sm" color="fg.muted">
            A lead is one person (their email). Activity usually moves inquiry →
            tour → application; pick someone to see their full history by funnel
            stage.
            {useSwipeLayout && (
              <>
                {" "}
                On small screens, swipe between the lead list and the funnel
                detail.
              </>
            )}
          </Text>
        </Box>

        <HStack gap="3">
          {isAdmin && (
            <Checkbox.Root
              checked={includeHidden}
              onCheckedChange={(e: { checked: boolean | "indeterminate" }) => {
                onIncludeHiddenChange(!!e.checked);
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
          placeholder="Search by email (e.g. sharma, kim, proton)"
          value={leadSearch}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            setLeadSearch(e.target.value)
          }
        />
      </Field.Root>

      {useSwipeLayout ? (
        <Box w="full">
          <Flex
            ref={mobileSwipeRef}
            w="full"
            gap="0"
            overflowX="auto"
            overflowY="hidden"
            onScroll={onMobileSwipeScroll}
            scrollSnapType="inline mandatory"
            style={{
              WebkitOverflowScrolling: "touch",
              scrollBehavior: "smooth",
            }}
            css={{
              scrollbarWidth: "thin",
              // Hide scrollbar on WebKit while keeping scroll (optional polish)
              "&::-webkit-scrollbar": { height: 6 },
            }}
          >
            <Box
              flex="0 0 100%"
              w="100%"
              maxW="100%"
              minW="0"
              scrollSnapAlign="start"
              scrollSnapStop="always"
              pr="1"
            >
              {leadListColumn}
            </Box>
            <Box
              flex="0 0 100%"
              w="100%"
              maxW="100%"
              minW="0"
              scrollSnapAlign="start"
              scrollSnapStop="always"
              pl="1"
            >
              {detailColumn}
            </Box>
          </Flex>
          <HStack justify="center" gap="2" pt="3">
            <Button
              variant="ghost"
              size="xs"
              px="2"
              fontWeight={mobileSwipePanel === 0 ? "semibold" : "normal"}
              color={mobileSwipePanel === 0 ? "fg" : "fg.muted"}
              onClick={() => scrollMobileToPanel(0)}
            >
              Leads
            </Button>
            <Text fontSize="xs" color="fg.muted">
              ·
            </Text>
            <Button
              variant="ghost"
              size="xs"
              px="2"
              fontWeight={mobileSwipePanel === 1 ? "semibold" : "normal"}
              color={mobileSwipePanel === 1 ? "fg" : "fg.muted"}
              onClick={() => scrollMobileToPanel(1)}
            >
              Activity
            </Button>
          </HStack>
        </Box>
      ) : (
        <SimpleGrid columns={{ base: 1, lg: 2 }} gap="6" alignItems="start">
          {leadListColumn}
          {detailColumn}
        </SimpleGrid>
      )}
    </VStack>
  );
}
