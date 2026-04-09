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
  VStack,
} from "@chakra-ui/react";
import { CalendarDays, Users } from "lucide-react";
import { type ChangeEvent, useEffect, useMemo, useState } from "react";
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

      <SimpleGrid columns={{ base: 1, lg: 2 }} gap="6" alignItems="start">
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
              minH={LEAD_ACTIVITY_EMPTY_MIN_H}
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

        <Box
          borderWidth="1px"
          borderColor="border"
          borderRadius="lg"
          bg={!selectedLeadEmail ? "bg.subtle" : "bg"}
          minH={LEAD_ACTIVITY_EMPTY_MIN_H}
          display="flex"
          flexDirection="column"
        >
          {!selectedLeadEmail ? (
            <Flex flex="1" align="center" justify="center">
              <EmptyStatePanel
                icon={CalendarDays}
                title="No activity to display"
                description="Select a lead on the left to see their inquiries, tours, and applications. If the list is empty, add funnel data in development or clear the email search."
              />
            </Flex>
          ) : (
            <VStack align="stretch" gap="4" p="4" flex="1" w="full">
              <Box>
                <Heading as="h4" size="sm" mb="1">
                  {selectedLeadEmail}
                </Heading>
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
                            <HStack
                              justify="space-between"
                              align="start"
                              gap="3"
                            >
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
  );
}
