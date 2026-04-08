import { Box, Button, Separator, Text, VStack } from "@chakra-ui/react";
import { Menu, X } from "lucide-react";
import { type ReactNode, useCallback, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

interface MobileNavDrawerProps {
  children: ReactNode;
}

export function MobileNavDrawer({ children }: MobileNavDrawerProps) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // Close drawer on navigation
  // biome-ignore lint/correctness/useExhaustiveDependencies: intentionally react to pathname changes
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Prevent body scroll when open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const toggle = useCallback(() => setOpen((prev) => !prev), []);

  return (
    <>
      <Button
        variant="ghost"
        size="sm"
        color="accent.contrast"
        p="1"
        minW="auto"
        onClick={toggle}
        aria-label={open ? "Close menu" : "Open menu"}
        display={{ base: "flex", md: "none" }}
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </Button>

      {/* Backdrop */}
      {open && (
        <Box
          position="fixed"
          inset="0"
          top="var(--nav-height, 56px)"
          bg="blackAlpha.500"
          zIndex="9"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Drawer panel */}
      <Box
        position="fixed"
        top="var(--nav-height, 56px)"
        right="0"
        bottom="0"
        w="280px"
        bg="accent.solid"
        color="accent.contrast"
        zIndex="10"
        transform={open ? "translateX(0)" : "translateX(100%)"}
        transition="transform 0.2s ease-in-out"
        overflowY="auto"
        display={{ base: "flex", md: "none" }}
        flexDirection="column"
      >
        <VStack align="stretch" gap="0" p="4">
          {children}
        </VStack>
      </Box>
    </>
  );
}

export function MobileNavLink({
  children,
  active = false,
}: {
  children: ReactNode;
  active?: boolean;
}) {
  return (
    <Box
      py="3"
      px="2"
      borderRadius="md"
      bg={active ? "whiteAlpha.200" : "transparent"}
      _hover={{ bg: "whiteAlpha.100" }}
    >
      <Text fontSize="sm" fontWeight={active ? "semibold" : "normal"}>
        {children}
      </Text>
    </Box>
  );
}

export function MobileNavDivider() {
  return <Separator borderColor="whiteAlpha.300" my="2" />;
}
