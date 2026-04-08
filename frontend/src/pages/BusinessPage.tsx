import {
  Box,
  Code,
  Collapsible,
  Container,
  Heading,
  HStack,
  List,
  Separator,
  Text,
  VStack,
} from "@chakra-ui/react";
import { Briefcase, ChevronRight, Home } from "lucide-react";
import type { ReactNode } from "react";
import { HeroSection } from "../components/HeroSection";

function CollapsibleSection({
  icon,
  title,
  summary,
  children,
}: {
  icon: ReactNode;
  title: string;
  summary: string;
  children: ReactNode;
}) {
  return (
    <Collapsible.Root w="full">
      <Collapsible.Trigger
        w="full"
        cursor="pointer"
        py="4"
        px="5"
        borderRadius="xl"
        borderWidth="1px"
        borderColor="border"
        bg="bg.subtle"
        _hover={{ bg: "bg.muted" }}
        transition="backgrounds"
        transitionDuration="fast"
      >
        <HStack justify="space-between" w="full" align="start">
          <VStack align="start" gap="1">
            <HStack gap="3">
              <Box color="accent.fg" flexShrink={0}>
                {icon}
              </Box>
              <Heading as="h3" size="md" fontWeight="semibold">
                {title}
              </Heading>
            </HStack>
            <Text fontSize="xs" color="fg.muted" textAlign="start">
              {summary}
            </Text>
          </VStack>
          <Collapsible.Indicator
            transition="transform"
            transitionDuration="normal"
            _open={{ transform: "rotate(90deg)" }}
            mt="1"
          >
            <ChevronRight size={18} />
          </Collapsible.Indicator>
        </HStack>
      </Collapsible.Trigger>

      <Collapsible.Content>
        <Box pt="5" pb="2" px="2">
          {children}
        </Box>
      </Collapsible.Content>
    </Collapsible.Root>
  );
}

export function BusinessPage() {
  return (
    <>
      <HeroSection title="The Business">
        <Text
          fontSize={{ base: "md", md: "lg" }}
          opacity="0.88"
          lineHeight="tall"
          maxW="2xl"
        >
          HalpRent is a fictional property-management platform built for this
          challenge. It's modeled on the real problems Nomad has tackled over
          the years — the data, the workflows, and the trade-offs are drawn from
          production experience — but the business itself exists purely for
          testing purposes.
        </Text>
      </HeroSection>

      <Container maxW="6xl" py={{ base: "12", md: "16" }} px="6">
        <VStack gap="5" align="start">
          <Text fontSize="sm" lineHeight="tall" color="fg">
            HalpRent offers digital property management for small landlords with
            1–10 rental houses. Many of these owners juggle their properties
            alongside a day job — and some don't even live in the same city.
            They need help with the parts of being a landlord that are hardest
            to do well at a distance.
          </Text>

          <Text fontSize="xs" color="fg.muted" lineHeight="tall">
            HalpRent earns its fee as a percentage of rent — but only once a
            property is leased. Speed-to-lease matters to everyone: the owner,
            the platform, and the operators who support leasing.
          </Text>

          <Separator />

          {/* Plans */}
          <HStack gap="8" align="start" wrap="wrap" w="full">
            {/* Full Service */}
            <Box
              flex="1"
              minW={{ base: "full", md: "260px" }}
              p="4"
              borderRadius="lg"
              borderWidth="1px"
              borderColor="border"
            >
              <Text fontWeight="semibold" fontSize="sm" mb="1">
                Full Service — 6%
              </Text>
              <Text fontSize="xs" color="fg.muted" lineHeight="tall">
                Everything in DIY, plus Professional Tenant Placement. Our
                operators use the same lead-interest signals to prioritize
                outreach, coordinate tours, and follow up fast — handling the
                most time-sensitive parts of filling a vacancy on the owner's
                behalf.
              </Text>
            </Box>

            {/* DIY */}
            <Box
              flex="1"
              minW={{ base: "full", md: "260px" }}
              p="4"
              borderRadius="lg"
              borderWidth="1px"
              borderColor="border"
            >
              <Text fontWeight="semibold" fontSize="sm" mb="1">
                DIY — 4%
              </Text>
              <Text fontSize="xs" color="fg.muted" lineHeight="tall">
                Owners handle their own showings and follow-up. The platform
                provides listing tools, pricing guidance, and visibility into
                interested leads so they can act quickly on their own.
              </Text>
            </Box>
          </HStack>

          <Separator />

          <Heading as="h2" size="lg" fontWeight="semibold">
            Who Uses HalpRent?
          </Heading>

          <CollapsibleSection
            icon={<Home size={18} />}
            title="Owners"
            summary="Small landlords managing 1–10 properties, often from their phone."
          >
            <VStack gap="4" align="start">
              <Text fontSize="xs" color="fg.muted" lineHeight="tall">
                HalpRent's owners are small-time landlords — each manages
                between 1 and 10 rental properties, and the majority have just a
                single rental. Many juggle their properties alongside a
                full-time job and may not live anywhere near the property
                itself. They rely on the platform for the parts of being a
                landlord that are hardest to manage at a distance.
              </Text>
              <Box w="full">
                <Text fontWeight="semibold" fontSize="sm" mb="1">
                  Device and tech comfort
                </Text>
                <List.Root gap="1" ps="5">
                  <List.Item fontSize="xs" color="fg.muted" lineHeight="tall">
                    Roughly 70% of owners primarily use their mobile phone to
                    manage their properties — checking in between errands, on a
                    lunch break, or from the couch
                  </List.Item>
                  <List.Item fontSize="xs" color="fg.muted" lineHeight="tall">
                    They skew older and are comfortable enough with technology
                    for everyday tasks like email and online banking, but
                    they're not power users — they tend to take things one step
                    at a time and don't explore interfaces the way a technical
                    person would
                  </List.Item>
                </List.Root>
              </Box>
            </VStack>
          </CollapsibleSection>

          <CollapsibleSection
            icon={<Briefcase size={18} />}
            title="Operators"
            summary="HalpRent employees who support owners full-time across dozens of properties."
          >
            <VStack gap="4" align="start">
              <Text fontSize="xs" color="fg.muted" lineHeight="tall">
                Operators are HalpRent employees whose full-time role is
                supporting owners. For Full Service properties, they handle
                Professional Tenant Placement — coordinating tours, following up
                with leads, and moving applicants toward a signed lease. They
                also regularly log in to the same UI views that owners see, so
                they can walk an owner through what they're looking at when they
                call in for help.
              </Text>
              <Box w="full">
                <Text fontWeight="semibold" fontSize="sm" mb="1">
                  How they work
                </Text>
                <List.Root gap="1" ps="5">
                  <List.Item fontSize="xs" color="fg.muted" lineHeight="tall">
                    They are deeply familiar with the platform and move through
                    it quickly — juggling dozens of properties at a time,
                    sorting through hundreds of inquiries, reviewing tour
                    feedback, and encouraging strong leads to apply
                  </List.Item>
                  <List.Item fontSize="xs" color="fg.muted" lineHeight="tall">
                    They work from the office or at home with laptops and
                    dedicated screens, and tend to keep multiple listings open
                    at once, scanning for what needs attention next
                  </List.Item>
                </List.Root>
              </Box>
            </VStack>
          </CollapsibleSection>
        </VStack>
      </Container>
    </>
  );
}
