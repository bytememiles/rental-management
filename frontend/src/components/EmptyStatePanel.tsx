import { Flex, Text, VStack } from "@chakra-ui/react";
import type { ComponentType } from "react";

/** Min height for lead activity column empty panels */
export const LEAD_ACTIVITY_EMPTY_MIN_H = { base: "260px", lg: "300px" };

/** Min height for listing detail funnel tables when there are no rows */
export const DATA_TABLE_EMPTY_MIN_H = { base: "220px", lg: "260px" };

export function EmptyStatePanel({
  icon: Icon,
  title,
  description,
  compact = false,
}: {
  icon: ComponentType<{ size?: number; strokeWidth?: number }>;
  title: string;
  description: string;
  compact?: boolean;
}) {
  const iconWrap = compact ? "11" : "14";
  const iconPx = compact ? 22 : 26;

  return (
    <VStack
      gap={compact ? "3" : "4"}
      py={compact ? "5" : "6"}
      px="4"
      textAlign="center"
      justify="center"
      align="center"
      w="full"
      maxW="sm"
      mx="auto"
    >
      <Flex
        align="center"
        justify="center"
        w={iconWrap}
        h={iconWrap}
        borderRadius="xl"
        bg="accent.subtle"
        color="accent.fg"
        flexShrink={0}
      >
        <Icon size={iconPx} strokeWidth={1.75} />
      </Flex>
      <VStack gap="1.5">
        <Text fontWeight="semibold" fontSize={compact ? "sm" : "md"} color="fg">
          {title}
        </Text>
        <Text fontSize="sm" color="fg.muted" lineHeight="1.65">
          {description}
        </Text>
      </VStack>
    </VStack>
  );
}
