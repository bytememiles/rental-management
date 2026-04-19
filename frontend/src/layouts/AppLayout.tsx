import {
  Box,
  Button,
  Container,
  Flex,
  Heading,
  HStack,
  Text,
} from "@chakra-ui/react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { Footer } from "@/components/Footer";
import {
  MobileNavDivider,
  MobileNavDrawer,
  MobileNavLink,
} from "@/components/MobileNavDrawer";
import { useAuth } from "@/contexts/AuthContext";

export function AppLayout() {
  const { user, isLoading, logout } = useAuth();
  const { pathname } = useLocation();

  return (
    <Box minH="100vh" bg="bg" display="flex" flexDirection="column">
      {/* Nav */}
      <Box
        as="nav"
        bg="accent.solid"
        color="accent.contrast"
        py="3"
        px="6"
        position="sticky"
        top="0"
        zIndex="10"
        style={{ "--nav-height": "56px" } as React.CSSProperties}
      >
        <Container maxW="6xl">
          <Flex justify="space-between" align="center">
            {/* Left: Logo + desktop links */}
            <HStack gap="6">
              <Heading
                as="h1"
                size="md"
                fontWeight="bold"
                letterSpacing="tight"
              >
                <Link
                  to="/listings"
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  Interview Challenge
                </Link>
              </Heading>
              {/* Desktop-only inline links */}
              <Link
                to="/listings"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <Text
                  fontSize="sm"
                  opacity="0.85"
                  _hover={{ opacity: 1 }}
                  display={{ base: "none", md: "block" }}
                >
                  Listings
                </Text>
              </Link>
            </HStack>

            {/* Desktop-only auth section */}
            <HStack gap="4" display={{ base: "none", md: "flex" }}>
              {!isLoading &&
                (user ? (
                  <HStack gap="3">
                    <Text fontSize="sm" opacity="0.85" truncate maxW="200px">
                      {user.email}
                    </Text>
                    <Button
                      size="xs"
                      variant="outline"
                      color="accent.contrast"
                      borderColor="accent.contrast"
                      opacity="0.85"
                      _hover={{ opacity: 1 }}
                      onClick={logout}
                    >
                      Logout
                    </Button>
                  </HStack>
                ) : (
                  <Link
                    to="/login"
                    style={{ textDecoration: "none", color: "inherit" }}
                  >
                    <Text fontSize="sm" opacity="0.85" _hover={{ opacity: 1 }}>
                      Login
                    </Text>
                  </Link>
                ))}
            </HStack>

            {/* Mobile hamburger + drawer */}
            <MobileNavDrawer>
              <Link
                to="/listings"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <MobileNavLink active={pathname.startsWith("/listings")}>
                  Listings
                </MobileNavLink>
              </Link>
              <Link
                to="/business"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <MobileNavLink active={pathname === "/business"}>
                  About the Business
                </MobileNavLink>
              </Link>
              <Link
                to="/tech-stack"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <MobileNavLink active={pathname === "/tech-stack"}>
                  About the Tech Stack
                </MobileNavLink>
              </Link>
              <MobileNavDivider />
              {!isLoading &&
                (user ? (
                  <>
                    <Box py="3" px="2">
                      <Text fontSize="xs" opacity="0.7" mb="1">
                        Signed in as
                      </Text>
                      <Text fontSize="sm" truncate>
                        {user.email}
                      </Text>
                    </Box>
                    <Box py="1" px="2">
                      <Button
                        size="sm"
                        variant="outline"
                        color="accent.contrast"
                        borderColor="whiteAlpha.400"
                        w="full"
                        onClick={logout}
                      >
                        Logout
                      </Button>
                    </Box>
                  </>
                ) : (
                  <Link
                    to="/login"
                    style={{ textDecoration: "none", color: "inherit" }}
                  >
                    <MobileNavLink active={pathname === "/login"}>
                      Login
                    </MobileNavLink>
                  </Link>
                ))}
            </MobileNavDrawer>
          </Flex>
        </Container>
      </Box>

      {/* Page content */}
      <Outlet />

      {/* Footer */}
      <Footer />
    </Box>
  );
}
