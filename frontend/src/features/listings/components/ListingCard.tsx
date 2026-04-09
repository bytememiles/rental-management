import { Badge, Box, HStack, Text, VStack } from "@chakra-ui/react";
import { Bath, BedDouble, Ruler } from "lucide-react";
import type { Listing } from "../../../api/listings";
import { PropertyPlaceholder } from "../../../components/PropertyPlaceholder";
import { formatRent } from "../../../utils/format";
import { formatShortDate } from "../utils";

export function ListingCard({
  listing,
  density,
}: {
  listing: Listing;
  density: "comfortable" | "compact";
}) {
  return (
    <Box
      w="full"
      borderRadius="lg"
      overflow="hidden"
      bg="bg"
      borderWidth="1px"
      borderColor="border"
      transition="box-shadow 0.2s"
      _hover={{ shadow: "md" }}
    >
      <Box position="relative">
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

      <Box p={density === "compact" ? "3" : "4"}>
        <Text
          fontWeight="semibold"
          fontSize="sm"
          lineHeight="snug"
          mb="2"
          truncate
        >
          {listing.address}
        </Text>

        <HStack gap="3" mb="3" color="fg.muted" fontSize="xs">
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
        </HStack>

        <HStack justify="space-between" align="start">
          <Text fontSize="lg" fontWeight="bold" color="accent.fg">
            {formatRent(listing.market_rent)}
            <Text as="span" fontSize="xs" fontWeight="normal" color="fg.muted">
              /mo
            </Text>
          </Text>
          <VStack gap="0" align="end">
            <Text fontSize="xs" color="fg.subtle" lineHeight="snug">
              {listing.unpublished_at
                ? `${formatShortDate(listing.published_at)} – ${formatShortDate(listing.unpublished_at)}`
                : `Published ${formatShortDate(listing.published_at)}`}
            </Text>
            <Text fontSize="xs" color="fg.subtle" lineHeight="snug">
              {listing.days_on_market}d on market
            </Text>
          </VStack>
        </HStack>
      </Box>
    </Box>
  );
}
