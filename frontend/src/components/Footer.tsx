import {
  Box,
  Container,
  Flex,
  HStack,
  Separator,
  SimpleGrid,
  Text,
  VStack,
} from "@chakra-ui/react";
import { Link, useLocation } from "react-router-dom";
import { StatusBadge } from "./StatusBadge";

export function Footer() {
  const { pathname } = useLocation();
  return (
    <Box
      as="footer"
      bg="accent.solid"
      color="accent.contrast"
      flex="1"
      display="flex"
      flexDirection="column"
      px="6"
    >
      <Container maxW="6xl" py="10">
        <VStack gap="8" align="stretch">
          {/* Link columns */}
          <SimpleGrid columns={{ base: 1, md: 4 }} gap={{ base: "3", md: "8" }}>
            <VStack align="start" gap="2">
              <Link
                to="/business"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <Text
                  fontSize="sm"
                  fontWeight={pathname === "/business" ? "semibold" : "normal"}
                  _hover={{ opacity: 0.8 }}
                >
                  About the Business
                </Text>
              </Link>
              <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
                <Text
                  fontSize="sm"
                  fontWeight={pathname === "/" ? "semibold" : "normal"}
                  _hover={{ opacity: 0.8 }}
                >
                  About the Challenge
                </Text>
              </Link>
              <Link
                to="/tech-stack"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <Text
                  fontSize="sm"
                  fontWeight={
                    pathname === "/tech-stack" ? "semibold" : "normal"
                  }
                  _hover={{ opacity: 0.8 }}
                >
                  About the Tech Stack
                </Text>
              </Link>
            </VStack>
            <VStack align="start" gap="2">
              <Link
                to="/listings"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <Text
                  fontSize="sm"
                  fontWeight={
                    pathname.startsWith("/listings") ? "semibold" : "normal"
                  }
                  _hover={{ opacity: 0.8 }}
                >
                  Listings
                </Text>
              </Link>
            </VStack>
          </SimpleGrid>

          {/* Bottom row */}
          <Separator borderColor="whiteAlpha.300" />
          <Flex
            justify="space-between"
            align="center"
            direction={{ base: "column", md: "row" }}
            gap="3"
          >
            <Text fontSize="sm" opacity="0.7">
              Product Engineering Interview Challenge
            </Text>
            <HStack gap="2">
              <Text fontSize="sm" opacity="0.85">
                API
              </Text>
              <StatusBadge />
            </HStack>
          </Flex>
        </VStack>
      </Container>
    </Box>
  );
}
