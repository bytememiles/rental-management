import { Badge, Box, HStack, Text, VStack } from "@chakra-ui/react";
import { Bath, BedDouble, Ruler } from "lucide-react";
import type { Listing } from "../../../api/listings";
import { PropertyPlaceholder } from "../../../components/PropertyPlaceholder";
import { formatRent } from "../../../utils/format";
import { formatShortDate } from "../utils";

export function ListingRow({
  listing,
  density,
}: {
  listing: Listing;
  density: "comfortable" | "compact";
}) {
  return (
    <HStack
      w="full"
      borderRadius="lg"
      overflow="hidden"
      bg="bg"
      borderWidth="1px"
      borderColor="border"
      transition="box-shadow 0.2s"
      _hover={{ shadow: "md" }}
      align="stretch"
    >
      <Box w="160px" flexShrink={0} position="relative">
        <PropertyPlaceholder />
        <Badge
          position="absolute"
          top="3"
          right="3"
          colorPalette={listing.status === "active" ? "green" : "gray"}
          variant="solid"
          fontSize="xs"
        >
          {listing.status === "active" ? "On Market" : "Off Market"}
        </Badge>
      </Box>

      <Box p={density === "compact" ? "3" : "4"} flex="1" minW={0}>
        <HStack justify="space-between" align="start" gap="4">
          <Box minW={0}>
            <Text
              fontWeight="semibold"
              fontSize="sm"
              lineHeight="snug"
              truncate
            >
              {listing.address}
            </Text>
            <HStack gap="3" mt="2" color="fg.muted" fontSize="xs" wrap="wrap">
              <HStack gap="1">
                <BedDouble size={14} />
                <Text>{listing.beds} bd</Text>
              </HStack>
              <HStack gap="1">
                <Bath size={14} />
                <Text>{listing.baths} ba</Text>
              </HStack>
              <HStack gap="1">
                <Ruler size={14} />
                <Text>{listing.sqft.toLocaleString()} sqft</Text>
              </HStack>
              <Text>{listing.days_on_market}d on market</Text>
            </HStack>
          </Box>

          <VStack align="end" gap="0">
            <Text fontSize="lg" fontWeight="bold" color="accent.fg">
              {formatRent(listing.market_rent)}
              <Text
                as="span"
                fontSize="xs"
                fontWeight="normal"
                color="fg.muted"
              >
                /mo
              </Text>
            </Text>
            <Text fontSize="xs" color="fg.subtle" lineHeight="snug">
              {listing.unpublished_at
                ? `${formatShortDate(listing.published_at)} – ${formatShortDate(
                    listing.unpublished_at,
                  )}`
                : `Published ${formatShortDate(listing.published_at)}`}
            </Text>
          </VStack>
        </HStack>
      </Box>
    </HStack>
  );
}
