import { Box, Container, Heading, VStack } from "@chakra-ui/react";
import type { ReactNode } from "react";

export function HeroSection({
  title,
  children,
  backgroundImage,
}: {
  title: string;
  children?: ReactNode;
  /** CSS `url(...)` value without wrapping `url()` — e.g. an absolute path or full URL. */
  backgroundImage?: string;
}) {
  const hasPhoto = Boolean(backgroundImage);

  return (
    <Box
      position="relative"
      color="white"
      minH={{ base: "220px", md: "260px" }}
      px="6"
      py="10"
      display="flex"
      alignItems="center"
      overflow="visible"
      bgGradient={hasPhoto ? undefined : "to-br"}
      gradientFrom={hasPhoto ? undefined : "lake.700"}
      gradientVia={hasPhoto ? undefined : "lake.600"}
      gradientTo={hasPhoto ? undefined : "lake.500"}
    >
      {hasPhoto && backgroundImage ? (
        <>
          <Box
            aria-hidden
            position="absolute"
            inset="0"
            zIndex={0}
            style={{
              backgroundImage: `url(${backgroundImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          <Box
            aria-hidden
            position="absolute"
            inset="0"
            bgGradient="to-br"
            gradientFrom="blackAlpha.800"
            gradientVia="blackAlpha.600"
            gradientTo="lake.950"
            zIndex={1}
          />
        </>
      ) : null}
      <Container maxW="6xl" w="full" position="relative" zIndex={2}>
        <VStack gap="5" align="start">
          <Heading
            as="h2"
            size={{ base: "2xl", md: "4xl" }}
            fontWeight="extrabold"
            lineHeight="tight"
            textShadow="0 2px 24px rgba(0,0,0,0.35)"
          >
            {title}
          </Heading>
          {children}
        </VStack>
      </Container>
    </Box>
  );
}
