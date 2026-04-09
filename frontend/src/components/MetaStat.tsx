import { Box, Text } from "@chakra-ui/react";
import type { ReactNode } from "react";

export function MetaStat({
  label,
  value,
}: {
  label: string;
  value: ReactNode;
}) {
  return (
    <Box p="4" borderWidth="1px" borderRadius="md" borderColor="border">
      <Text fontSize="xs" color="fg.muted" mb="1">
        {label}
      </Text>
      <Box fontWeight="semibold">{value}</Box>
    </Box>
  );
}
