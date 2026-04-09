import { Box, HStack, Text } from "@chakra-ui/react";
import {
  ChevronRight,
  FileText,
  Footprints,
  MessageSquare,
} from "lucide-react";
import type { ListingLead } from "@/api/listings";

const steps = [
  {
    key: "inquiry",
    label: "Inquiry",
    Icon: MessageSquare,
    test: (lead: ListingLead) => lead.inquiries_count > 0,
  },
  {
    key: "tour",
    label: "Tour",
    Icon: Footprints,
    test: (lead: ListingLead) => lead.tours_count > 0,
  },
  {
    key: "application",
    label: "Application",
    Icon: FileText,
    test: (lead: ListingLead) => lead.applications_count > 0,
  },
] as const;

/** At-a-glance funnel: inquiry → tour → application. */
export function LeadFunnelProgress({ lead }: { lead: ListingLead }) {
  return (
    <HStack gap="1" align="center" mt="3" flexWrap="wrap">
      {steps.map((step, idx) => {
        const done = step.test(lead);
        const Icon = step.Icon;
        return (
          <HStack key={step.key} gap="1" align="center">
            {idx > 0 && (
              <ChevronRight
                size={14}
                aria-hidden
                style={{ opacity: 0.45, flexShrink: 0 }}
              />
            )}
            <HStack
              gap="1.5"
              align="center"
              px="2"
              py="1"
              borderRadius="md"
              borderWidth="1px"
              borderColor={done ? "accent.emphasized" : "border"}
              bg={done ? "accent.subtle" : "bg.subtle"}
              color={done ? "accent.fg" : "fg.muted"}
            >
              <Icon size={14} strokeWidth={2} aria-hidden />
              <Text fontSize="xs" fontWeight="medium">
                {step.label}
              </Text>
              {done ? (
                <Box
                  w="6px"
                  h="6px"
                  borderRadius="full"
                  bg="accent.solid"
                  title="Completed"
                  aria-label={`${step.label} completed`}
                />
              ) : (
                <Box
                  w="6px"
                  h="6px"
                  borderRadius="full"
                  borderWidth="1px"
                  borderColor="border"
                  bg="transparent"
                  aria-label={`${step.label} not yet`}
                />
              )}
            </HStack>
          </HStack>
        );
      })}
    </HStack>
  );
}
