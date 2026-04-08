import {
  Box,
  Code as ChakraCode,
  HStack,
  Separator,
  Text,
  VStack,
} from "@chakra-ui/react";
import { LogIn } from "lucide-react";

export function TestAccounts() {
  return (
    <Box
      p="5"
      borderRadius="xl"
      borderWidth="1px"
      borderColor="border"
      bg="bg.subtle"
    >
      <HStack gap="2" mb="4">
        <Box color="accent.fg">
          <LogIn size={16} />
        </Box>
        <Text fontWeight="semibold" fontSize="sm">
          Test Accounts
        </Text>
      </HStack>

      <VStack gap="4" align="start">
        <Box>
          <Text
            fontSize="xs"
            fontWeight="semibold"
            color="fg.subtle"
            textTransform="uppercase"
            letterSpacing="wide"
            mb="1"
          >
            Employees (Operators)
          </Text>
          <VStack gap="1" align="start">
            <Text fontSize="xs" color="fg.muted">
              Email:{" "}
              <ChakraCode size="xs" fontWeight="bold">
                admintest@example.com
              </ChakraCode>
            </Text>
            <Text fontSize="xs" color="fg.muted">
              Password:{" "}
              <ChakraCode size="xs" fontWeight="bold">
                admintest
              </ChakraCode>
            </Text>
          </VStack>
        </Box>

        <Separator />

        <Box>
          <Text
            fontSize="xs"
            fontWeight="semibold"
            color="fg.subtle"
            textTransform="uppercase"
            letterSpacing="wide"
            mb="1"
          >
            Owners (Example)
          </Text>
          <VStack gap="1" align="start">
            <Text fontSize="xs" color="fg.muted">
              Email:{" "}
              <ChakraCode size="xs" fontWeight="bold">
                andrew.allen783@example.com
              </ChakraCode>
            </Text>
            <Text fontSize="xs" color="fg.muted">
              Password:{" "}
              <ChakraCode size="xs" fontWeight="bold">
                ownertest
              </ChakraCode>
            </Text>
            <Text fontSize="xs" color="fg.muted" mt="3">
              All owner accounts can be seen via the{" "}
              <ChakraCode size="xs">User.owner</ChakraCode> scope to get their
              email. They use their email +{" "}
              <ChakraCode size="xs">ownertest</ChakraCode> as the password. The
              example above is pre-selected so you can start exploring right
              away.
            </Text>
          </VStack>
        </Box>
      </VStack>
    </Box>
  );
}
