import {
  Box,
  Link as ChakraLink,
  Code,
  Collapsible,
  Container,
  Heading,
  HStack,
  List,
  Text,
  VStack,
} from "@chakra-ui/react";
import {
  ChevronRight,
  ExternalLink,
  Gauge,
  Layers,
  Monitor,
  Server,
  Terminal,
} from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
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

function SectionHeading({ icon, title }: { icon: ReactNode; title: string }) {
  return (
    <HStack gap="2" mb="2">
      <Box color="accent.fg" flexShrink={0}>
        {icon}
      </Box>
      <Text fontWeight="semibold" fontSize="sm">
        {title}
      </Text>
    </HStack>
  );
}

function DocLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <ChakraLink
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      fontSize="xs"
      color="accent.fg"
      _hover={{ textDecoration: "underline" }}
    >
      <HStack gap="1">
        <Text>{children}</Text>
        <ExternalLink size={10} />
      </HStack>
    </ChakraLink>
  );
}

export function TechStackPage() {
  return (
    <>
      <HeroSection title="The Tech Stack">
        <Text
          fontSize={{ base: "md", md: "lg" }}
          opacity="0.88"
          lineHeight="tall"
          maxW="2xl"
        >
          Everything runs in Docker Compose — no local toolchain required. Below
          is what's inside, with links to documentation for the less common
          pieces.
        </Text>
      </HeroSection>

      <Container maxW="6xl" py={{ base: "12", md: "16" }} px="6">
        <VStack gap="4" align="start">
          <CollapsibleSection
            icon={<Layers size={18} />}
            title="Frontend + Backend"
            summary="Rails 8.1 API, React 19 with Chakra UI, PostgreSQL, Redis — all running in Docker Compose."
          >
            <HStack gap="8" align="start" wrap="wrap" w="full">
              <Box flex="1" minW="240px">
                <SectionHeading icon={<Server size={16} />} title="Backend" />
                <List.Root gap="1" ps="5">
                  <List.Item fontSize="xs" color="fg.muted">
                    Ruby on Rails 8.1 (API mode)
                  </List.Item>
                  <List.Item fontSize="xs" color="fg.muted">
                    PostgreSQL + PostGIS
                  </List.Item>
                  <List.Item fontSize="xs" color="fg.muted">
                    Redis
                  </List.Item>
                  <List.Item fontSize="xs" color="fg.muted">
                    Sidekiq (jobs)
                  </List.Item>
                  <List.Item fontSize="xs" color="fg.muted">
                    RSpec
                  </List.Item>
                  <List.Item fontSize="xs" color="fg.muted">
                    RuboCop + Brakeman
                  </List.Item>
                  <List.Item fontSize="xs" color="fg.muted">
                    Bullet (N+1 query detection)
                  </List.Item>
                </List.Root>

                <Text
                  fontSize="2xs"
                  fontWeight="semibold"
                  color="fg.subtle"
                  textTransform="uppercase"
                  letterSpacing="wide"
                  mt="3"
                  mb="1"
                  ps="5"
                >
                  Gems with docs
                </Text>
                <List.Root gap="1" ps="5">
                  <List.Item fontSize="xs" color="fg.muted">
                    <HStack gap="2">
                      <Text>Scenic</Text>
                      <DocLink href="https://github.com/scenic-views/scenic">
                        Docs
                      </DocLink>
                    </HStack>
                  </List.Item>
                  <List.Item fontSize="xs" color="fg.muted">
                    <HStack gap="2">
                      <Text>activerecord-import</Text>
                      <DocLink href="https://github.com/zdennis/activerecord-import">
                        Docs
                      </DocLink>
                    </HStack>
                  </List.Item>
                </List.Root>
              </Box>

              <Box flex="1" minW="240px">
                <SectionHeading icon={<Monitor size={16} />} title="Frontend" />
                <List.Root gap="1" ps="5">
                  <List.Item fontSize="xs" color="fg.muted">
                    TypeScript (TSGo Native Preview)
                  </List.Item>
                  <List.Item fontSize="xs" color="fg.muted">
                    Bun (runtime, bundler, package manager)
                  </List.Item>
                  <List.Item fontSize="xs" color="fg.muted">
                    React 19 + React Router
                  </List.Item>
                  <List.Item fontSize="xs" color="fg.muted">
                    Biome
                  </List.Item>
                </List.Root>

                <Text
                  fontSize="2xs"
                  fontWeight="semibold"
                  color="fg.subtle"
                  textTransform="uppercase"
                  letterSpacing="wide"
                  mt="3"
                  mb="1"
                  ps="5"
                >
                  Libraries with docs
                </Text>
                <List.Root gap="1" ps="5">
                  <List.Item fontSize="xs" color="fg.muted">
                    <HStack gap="2">
                      <Text>Chakra UI</Text>
                      <DocLink href="https://chakra-ui.com/">Docs</DocLink>
                      <DocLink href="https://chakra-ui.com/docs/get-started/ai/llms">
                        LLM Guide
                      </DocLink>
                    </HStack>
                  </List.Item>
                  <List.Item fontSize="xs" color="fg.muted">
                    <HStack gap="2">
                      <Text>Playwright</Text>
                      <DocLink href="https://playwright.dev/docs/writing-tests">
                        Writing Tests
                      </DocLink>
                    </HStack>
                  </List.Item>
                  <List.Item fontSize="xs" color="fg.muted">
                    <HStack gap="2">
                      <Text>Vitest Browser Mode</Text>
                      <DocLink href="https://vitest.dev/guide/browser/">
                        Guide
                      </DocLink>
                    </HStack>
                  </List.Item>
                </List.Root>
              </Box>
            </HStack>
          </CollapsibleSection>

          <CollapsibleSection
            icon={<Terminal size={18} />}
            title="Developer Scripts"
            summary="Scripts to help you get started working on the app quickly — all commands run inside Docker."
          >
            <VStack gap="4" align="start">
              <Text fontSize="xs" color="fg.muted" lineHeight="tall">
                You don't need Ruby, Bun, or Node installed locally. Every
                command runs inside a Docker container via the{" "}
                <Code size="xs">bin/</Code> scripts.
              </Text>
              <VStack gap="2" align="start" w="full">
                {[
                  [
                    "bin/rails <cmd>",
                    "Rails commands (console, db:migrate, \u2026)",
                  ],
                  ["bin/test", "backend \u00b7 frontend \u00b7 e2e \u00b7 all"],
                  ["bin/fmt", "Auto-format (rubyfmt + Biome)"],
                  [
                    "bin/lint",
                    "Lint & security (RuboCop, Brakeman, Biome, tsgo)",
                  ],
                  ["bin/exec <svc> <cmd>", "Run any command in a container"],
                  [
                    "bin/db-restore",
                    "Reset the dev database to its original seed state",
                  ],
                  [
                    "bin/top-users",
                    "Top 20 owner accounts by listing activity (find QA logins)",
                  ],
                  [
                    "bin/qa-listings",
                    "Highest & lowest activity listings by ID (find QA targets)",
                  ],
                ].map(([cmd, desc]) => (
                  <Box key={cmd} w="full">
                    <Code size="xs" whiteSpace="nowrap">
                      {cmd}
                    </Code>
                    <Text fontSize="xs" color="fg.muted" mt="0.5">
                      {desc}
                    </Text>
                  </Box>
                ))}
              </VStack>
              <Text fontSize="xs" color="fg.muted" lineHeight="tall">
                Seed data maintenance: <Code size="xs">bin/db-generate</Code>{" "}
                regenerates all fixtures and produces a fresh dump;{" "}
                <Code size="xs">bin/db-dump</Code> snapshots the current
                database. These are unlikely to be needed during normal
                development.
              </Text>
            </VStack>
          </CollapsibleSection>

          <CollapsibleSection
            icon={<Gauge size={18} />}
            title="Latency Simulator"
            summary="Every API request is delayed to simulate real-world network conditions for mobile users."
          >
            <VStack gap="4" align="start">
              <Text fontSize="xs" color="fg.muted" lineHeight="tall">
                Many of our property owners manage their rentals from their
                phone. To help you experience what the customer sees in those
                conditions, every API request in development is delayed by a
                configurable amount — simulating the impact of slow internet on
                a per-request basis. The default is <Code size="xs">250ms</Code>{" "}
                per request, set via the{" "}
                <Code size="xs">SIMULATED_LATENCY_MS</Code> environment variable
                in Docker Compose.
              </Text>
              <Text fontSize="xs" color="fg.muted" lineHeight="tall">
                You can override the delay per-page by adding a{" "}
                <Code size="xs">latency</Code> query parameter (in
                milliseconds). The frontend API client automatically forwards it
                to every backend request on the page, so you don't need to
                configure anything per-endpoint:
              </Text>
              <VStack gap="2" align="start" w="full">
                {(
                  [
                    ["/listings?latency=0", "No delay"],
                    ["/listings?latency=2000", "2-second delay"],
                  ] as const
                ).map(([url, desc]) => (
                  <Box key={url} w="full">
                    <ChakraLink asChild>
                      <Link to={url}>
                        <Code size="xs" whiteSpace="nowrap">
                          {url}
                        </Code>
                      </Link>
                    </ChakraLink>
                    <Text fontSize="xs" color="fg.muted" mt="0.5">
                      {desc}
                    </Text>
                  </Box>
                ))}
              </VStack>
            </VStack>
          </CollapsibleSection>
        </VStack>
      </Container>
    </>
  );
}
