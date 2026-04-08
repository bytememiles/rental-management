import {
  Box,
  Collapsible,
  Container,
  Heading,
  HStack,
  List,
  Separator,
  Text,
  VStack,
} from "@chakra-ui/react";
import {
  ChevronRight,
  CircleHelp,
  Clock,
  Code,
  EyeOff,
  GitPullRequest,
  LayoutDashboard,
  MonitorSmartphone,
  Scroll,
  Users,
} from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { HeroSection } from "../components/HeroSection";

function InfoCard({
  icon,
  title,
  children,
}: {
  icon: ReactNode;
  title: string;
  children: ReactNode;
}) {
  return (
    <Box flex="1" minW="240px">
      <HStack gap="2" mb="1">
        <Box color="accent.fg" flexShrink={0}>
          {icon}
        </Box>
        <Text fontWeight="semibold" fontSize="sm">
          {title}
        </Text>
      </HStack>
      <Text fontSize="xs" color="fg.muted" lineHeight="tall">
        {children}
      </Text>
    </Box>
  );
}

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

export function ChallengePage() {
  return (
    <>
      <HeroSection title="The Challenge">
        <Text
          fontSize={{ base: "md", md: "lg" }}
          opacity="0.88"
          lineHeight="tall"
          maxW="2xl"
        >
          This challenge is designed to test your product engineering skills —
          not just technical aptitude, but your ability to think through stated
          product goals, ask clarifying questions, make obvious enhancements
          with justification, and develop the feature end to end.
        </Text>
      </HeroSection>

      <Container maxW="6xl" py={{ base: "12", md: "16" }} px="6">
        <VStack gap="4" align="start">
          {/* Guidelines */}
          <Text
            fontSize="xs"
            fontWeight="semibold"
            letterSpacing="wide"
            textTransform="uppercase"
            color="accent.fg"
          >
            Start here
          </Text>
          <CollapsibleSection
            icon={<Scroll size={18} />}
            title="Guidelines"
            summary="Time box, expectations, how to submit, and tips for working through the challenge."
          >
            <VStack gap="5" align="start">
              <Text fontSize="sm" lineHeight="tall" color="fg">
                Read through the guidelines below, then check out{" "}
                <Link
                  to="/business"
                  style={{
                    fontWeight: 600,
                    textDecoration: "underline",
                    textUnderlineOffset: "3px",
                  }}
                >
                  The Business
                </Link>{" "}
                for background on HalpRent — the fictional property-management
                platform you'll be building for. The context there will help you
                make better product decisions as you work.
              </Text>

              <Separator />

              <HStack gap="8" align="start" wrap="wrap" w="full">
                {/* Left column — longer cards */}
                <VStack flex="1" minW="240px" gap="5" align="start">
                  <InfoCard icon={<Code size={16} />} title="What you'll do">
                    Implement the features described below. You're free to
                    enhance them, clean up abstractions, or extend the scope as
                    you see fit.{" "}
                    <Text as="span" fontWeight="medium" color="fg">
                      What you accomplish matters less than how you think about
                      it.
                    </Text>{" "}
                    Structure your code so it's easy to change later — without
                    over-engineering for needs that don't exist yet. In the
                    follow-up conversation, we may ask how you'd extend what you
                    built to meet other needs of the platform.
                  </InfoCard>

                  <InfoCard
                    icon={<CircleHelp size={16} />}
                    title="Keep a running list of questions"
                  >
                    As you work, note anything you'd raise in a scoping meeting
                    — unclear specs, assumptions you're making, product
                    suggestions, edge cases. Bring this list to the follow-up
                    conversation.
                  </InfoCard>
                </VStack>

                {/* Right column — shorter cards */}
                <VStack flex="1" minW="240px" gap="5" align="start">
                  <InfoCard icon={<Clock size={16} />} title="Time box">
                    Aim to spend less than 3 hours total. We're not looking for
                    perfection — we want to see how you prioritize and make
                    trade-offs under realistic constraints. Keeping a list of
                    things you would have liked to implement given more time
                    will be helpful — it's something we're likely to discuss in
                    the follow-up interview.
                  </InfoCard>

                  <InfoCard
                    icon={<MonitorSmartphone size={16} />}
                    title="LLM usage"
                  >
                    You're welcome to use LLM-assisted tooling if that's part of
                    your normal workflow. If you don't have your own setup, ask
                    your interviewer for an API key. Be prepared to discuss how
                    you worked with the tool.
                  </InfoCard>

                  <InfoCard
                    icon={<GitPullRequest size={16} />}
                    title="Submitting your work"
                  >
                    When you're done, open a pull request against this repo.
                  </InfoCard>
                </VStack>
              </HStack>
            </VStack>
          </CollapsibleSection>

          {/* Features */}
          <Text
            fontSize="xs"
            fontWeight="semibold"
            letterSpacing="wide"
            textTransform="uppercase"
            color="fg.muted"
            mt="4"
          >
            Features
          </Text>
          <CollapsibleSection
            icon={<EyeOff size={18} />}
            title="The Quick Win — Hide Activity"
            summary="Let owners and operators hide inquiries, tours, or applications they no longer want to see."
          >
            <VStack gap="4" align="start">
              <Text fontSize="sm" lineHeight="tall" color="fg">
                Owners sometimes see multiple inquiries from the same person,
                obviously fake inquiries from spam emails, or activity from
                someone who has since said "I'm no longer interested." They
                frequently ask for the ability to hide this clutter from their
                view.
              </Text>

              <Box w="full">
                <Text fontWeight="semibold" fontSize="sm" mb="1">
                  What to build
                </Text>
                <List.Root gap="1" ps="5">
                  <List.Item fontSize="xs" color="fg.muted" lineHeight="tall">
                    Both owners and operators can hide an inquiry, tour, or
                    application — once hidden, it no longer appears in the
                    owner's views
                  </List.Item>
                  <List.Item fontSize="xs" color="fg.muted" lineHeight="tall">
                    Operators should also have the option to "show hidden
                    activity" — a toggle or button that reveals hidden items and
                    allows them to un-hide anything that was hidden by mistake
                  </List.Item>
                  <List.Item fontSize="xs" color="fg.muted" lineHeight="tall">
                    The relevant tables have already been fitted with a{" "}
                    <Text as="span" fontFamily="mono" fontSize="xs">
                      hidden_at
                    </Text>{" "}
                    column — use it to track visibility state
                  </List.Item>
                </List.Root>
              </Box>
            </VStack>
          </CollapsibleSection>

          {/* The Big Feature */}
          <CollapsibleSection
            icon={<Users size={18} />}
            title="The Big Feature — Lead Activity Feed"
            summary="Build a unified lead view that groups inquiries, tours, and applications by person for a given listing."
          >
            <VStack gap="4" align="start">
              <Text fontSize="sm" lineHeight="tall" color="fg">
                HalpRent operators and owners need a way to see who's interested
                in a listing and how far along each person is in the leasing
                process. Right now, inquiries, tours, and applications are
                displayed separately — there's no unified view that groups
                activity by person.
              </Text>

              {/* What is a lead? */}
              <Box w="full">
                <Text fontWeight="semibold" fontSize="sm" mb="1">
                  What is a lead?
                </Text>
                <Text fontSize="xs" color="fg.muted" lineHeight="tall">
                  A lead is a unique person — identified by their email address
                  — who has expressed interest in a listing through one or more
                  activities: an inquiry, a tour, or an application.
                </Text>
              </Box>

              {/* The funnel */}
              <Box w="full">
                <Text fontWeight="semibold" fontSize="sm" mb="1">
                  The funnel
                </Text>
                <List.Root gap="1" ps="5">
                  <List.Item fontSize="xs" color="fg.muted" lineHeight="tall">
                    A lead's activity follows a natural progression:{" "}
                    <Text as="span" fontWeight="semibold" color="fg">
                      inquiry → tour → application
                    </Text>
                  </List.Item>
                  <List.Item fontSize="xs" color="fg.muted" lineHeight="tall">
                    Only an application is technically required to move forward
                    — but most applicants will have a tour, an inquiry, or both
                  </List.Item>
                  <List.Item fontSize="xs" color="fg.muted" lineHeight="tall">
                    The lead view should show where each person stands in this
                    funnel at a glance, showing only the most recent activity of
                    each type
                  </List.Item>
                </List.Root>
              </Box>

              {/* What to build */}
              <Box w="full">
                <Text fontWeight="semibold" fontSize="sm" mb="1">
                  What to build
                </Text>
                <List.Root gap="1" ps="5">
                  <List.Item fontSize="xs" color="fg.muted" lineHeight="tall">
                    A unified lead view on the listing detail page that groups
                    all activity by person, so an operator or owner can quickly
                    understand how far through the funnel each lead is
                  </List.Item>
                  <List.Item fontSize="xs" color="fg.muted" lineHeight="tall">
                    Clicking a lead should show the full, un-aggregated activity
                    history for that person
                  </List.Item>
                  <List.Item fontSize="xs" color="fg.muted" lineHeight="tall">
                    Activity that has been hidden (see The Quick Win) should
                    also be excluded from this unified view
                  </List.Item>
                  <List.Item fontSize="xs" color="fg.muted" lineHeight="tall">
                    The view should be accessible to both operators (admins) and
                    owners
                  </List.Item>
                  <List.Item fontSize="xs" color="fg.muted" lineHeight="tall">
                    This is a product feature, not a data dump — we're looking
                    for a{" "}
                    <Text as="span" fontWeight="semibold" color="fg">
                      polished, purposeful interface
                    </Text>{" "}
                    that an operator or owner would actually want to use
                    day-to-day
                  </List.Item>
                </List.Root>
              </Box>

              {/* How to build */}
              <Box w="full">
                <Text fontWeight="semibold" fontSize="sm" mb="1">
                  How to build it
                </Text>
                <Text fontSize="xs" color="fg.muted" lineHeight="tall">
                  That's entirely up to you. New tables, SQL views, changes to
                  existing models, new tooling to improve the UX — whatever
                  you'd reach for if you were building this in the real world.
                  We'll be reviewing both the code and the interface — how well
                  the feature solves the problem as a product experience, not
                  just technically — then looking to discuss why you made the
                  choices you did, what you might consider with more time, and
                  how you'd extend the feature for other use cases in the
                  future.
                </Text>
              </Box>
            </VStack>
          </CollapsibleSection>

          {/* Bonus Feature */}
          <CollapsibleSection
            icon={<LayoutDashboard size={18} />}
            title="Bonus Feature — Listing Pipeline"
            summary="Only if time allows — shape an MVP for an operator-focused listings dashboard. More of a talking point than a polished deliverable."
          >
            <VStack gap="4" align="start">
              <Box
                w="full"
                p="4"
                borderRadius="lg"
                borderWidth="1px"
                borderColor="yellow.500/30"
                bg="yellow.500/5"
              >
                <Text fontWeight="semibold" fontSize="xs" mb="1">
                  Only attempt this if the Lead Activity Feed proved
                  straightforward and you have significant time remaining.
                </Text>
                <Text fontSize="xs" color="fg.muted" lineHeight="tall">
                  This feature is intentionally light on spec. We're less
                  interested in a polished implementation and more interested in
                  how you'd shape an MVP with limited direction — the kind of
                  quick, iterative product thinking that helps a team begin
                  scoping a solution to a real business problem. Treat what you
                  build here as a talking point for our follow-up conversation.
                </Text>
              </Box>

              <Text fontSize="sm" lineHeight="tall" color="fg">
                The HalpRent platform has grown quickly. The current listings UI
                was effective when operators managed a handful of properties,
                but it's become something they have to click through far too
                often to find what actually needs their attention. They need a
                way to immediately identify which listings require their effort
                right now.
              </Text>

              <Box w="full">
                <Text fontWeight="semibold" fontSize="sm" mb="1">
                  The problem
                </Text>
                <Text fontSize="xs" color="fg.muted" lineHeight="tall">
                  Full Service operators are responsible for the most
                  time-sensitive parts of leasing — coordinating tours,
                  following up with interested leads, and moving applicants
                  toward a signed lease. Today, they have no single view that
                  surfaces which listings need a critical action, like sending
                  an application link to a lead who liked a tour, or selecting
                  an applicant group to begin preparing a lease.
                </Text>
              </Box>

              <Box w="full">
                <Text fontWeight="semibold" fontSize="sm" mb="1">
                  What to explore
                </Text>
                <Text fontSize="xs" color="fg.muted" lineHeight="tall">
                  Build a different form of listings UI — scoped to Full Service
                  properties only — that helps operators quickly identify
                  listings that need some form of critical action. What those
                  actions are, how they're surfaced, and how the interface is
                  structured is up to you.
                </Text>
              </Box>
            </VStack>
          </CollapsibleSection>
        </VStack>
      </Container>
    </>
  );
}
