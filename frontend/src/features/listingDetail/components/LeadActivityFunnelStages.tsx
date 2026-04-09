import {
  Badge,
  Box,
  Heading,
  HStack,
  Separator,
  Text,
  VStack,
} from "@chakra-ui/react";
import { FileText, Footprints, MessageSquare } from "lucide-react";
import type { ReactNode } from "react";
import { useMemo } from "react";
import type { LeadTimelineItem } from "@/api/listings";

const stageMeta = {
  inquiry: {
    title: "Inquiries",
    subtitle: "Questions and messages from listing sites.",
    Icon: MessageSquare,
    palette: "gray" as const,
    iconColor: "gray.600",
  },
  tour: {
    title: "Tours",
    subtitle: "Scheduled or completed showings.",
    Icon: Footprints,
    palette: "blue" as const,
    iconColor: "blue.600",
  },
  application: {
    title: "Applications",
    subtitle: "Submitted applications and scores.",
    Icon: FileText,
    palette: "purple" as const,
    iconColor: "purple.600",
  },
};

export type RenderActivityCard = (item: LeadTimelineItem) => ReactNode;

export function LeadActivityFunnelStages({
  timeline,
  renderActivityCard,
}: {
  timeline: LeadTimelineItem[];
  renderActivityCard: RenderActivityCard;
}) {
  const grouped = useMemo(() => {
    const inquiries = timeline
      .filter((i) => i.activity_type === "inquiry")
      .sort(
        (a, b) =>
          new Date(b.occurred_at).getTime() - new Date(a.occurred_at).getTime(),
      );
    const tours = timeline
      .filter((i) => i.activity_type === "tour")
      .sort(
        (a, b) =>
          new Date(b.occurred_at).getTime() - new Date(a.occurred_at).getTime(),
      );
    const applications = timeline
      .filter((i) => i.activity_type === "application")
      .sort(
        (a, b) =>
          new Date(b.occurred_at).getTime() - new Date(a.occurred_at).getTime(),
      );
    return { inquiry: inquiries, tour: tours, application: applications };
  }, [timeline]);

  const order = ["inquiry", "tour", "application"] as const;

  return (
    <VStack align="stretch" gap="0" w="full">
      {order.map((key, idx) => {
        const meta = stageMeta[key];
        const items = grouped[key];
        const Icon = meta.Icon;

        return (
          <Box key={key}>
            {idx > 0 ? <Separator my="4" /> : null}
            <VStack align="stretch" gap="3">
              <HStack gap="2" align="start" flexWrap="wrap">
                <Box color={meta.iconColor} mt="0.5" aria-hidden>
                  <Icon size={18} strokeWidth={2} />
                </Box>
                <Box flex="1" minW="0">
                  <HStack gap="2" flexWrap="wrap" align="center">
                    <Heading as="h5" size="xs" fontWeight="semibold">
                      {meta.title}
                    </Heading>
                    <Badge
                      variant="subtle"
                      colorPalette={meta.palette}
                      size="sm"
                    >
                      {items.length} {items.length === 1 ? "event" : "events"}
                    </Badge>
                  </HStack>
                  <Text fontSize="xs" color="fg.muted" mt="0.5">
                    {meta.subtitle}
                  </Text>
                </Box>
              </HStack>

              {items.length === 0 ? (
                <Box
                  borderWidth="1px"
                  borderStyle="dashed"
                  borderColor="border"
                  borderRadius="md"
                  px="3"
                  py="3"
                  bg="bg.subtle"
                >
                  <Text fontSize="sm" color="fg.muted">
                    No {meta.title.toLowerCase()} for this lead.
                  </Text>
                </Box>
              ) : (
                <VStack align="stretch" gap="3">
                  {items.map((item) => (
                    <Box key={`${item.activity_type}-${item.activity_id}`}>
                      {renderActivityCard(item)}
                    </Box>
                  ))}
                </VStack>
              )}
            </VStack>
          </Box>
        );
      })}
    </VStack>
  );
}
