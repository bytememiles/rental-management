import { Box, Container, Heading, VStack } from "@chakra-ui/react";
import type { ReactNode } from "react";

export function HeroSection({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <Box
      bgGradient="to-br"
      gradientFrom="lake.700"
      gradientVia="lake.600"
      gradientTo="lake.500"
      color="white"
      minH={{ base: "220px", md: "260px" }}
      px="6"
      py="10"
      display="flex"
      alignItems="center"
    >
      <Container maxW="6xl" w="full">
        <VStack gap="5" align="start">
          <Heading
            as="h2"
            size={{ base: "2xl", md: "4xl" }}
            fontWeight="extrabold"
            lineHeight="tight"
          >
            {title}
          </Heading>
          {children}
        </VStack>
      </Container>
    </Box>
  );
}
