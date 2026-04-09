import {
  Badge,
  Box,
  Button,
  Checkbox,
  Field,
  Heading,
  HStack,
  Input,
  SimpleGrid,
  Spinner,
  Text,
  VStack,
} from "@chakra-ui/react";
import { type ChangeEvent, useEffect, useState } from "react";
import type {
  LeadTimelineItem,
  ListingLead,
  PagyMeta,
} from "../../../api/listings";
import {
  fetchLeadTimeline,
  fetchListingLeads,
  setListingApplicationHidden,
  setListingInquiryHidden,
  setListingTourHidden,
} from "../../../api/listings";

export function LeadActivitySection({
  listingId,
  isAdmin,
}: {
  listingId: number;
  isAdmin: boolean;
}) {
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

  return (
    <VStack align="stretch" gap="4">
      <HStack justify="space-between" align="start" wrap="wrap">
        <Box>
          <Heading as="h3" size="md">
            Lead activity
          </Heading>
          <Text fontSize="sm" color="fg.muted">
            A unified view of inquiries, tours, and applications grouped by
            person.
          </Text>
        </Box>

        <HStack gap="3">
          {isAdmin && (
            <Checkbox.Root
              checked={includeHidden}
              onCheckedChange={(e: { checked: boolean | "indeterminate" }) => {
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
                            <Badge variant="subtle">{item.activity_type}</Badge>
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
  );
}
