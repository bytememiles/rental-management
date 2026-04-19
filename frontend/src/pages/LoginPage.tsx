import {
  Box,
  Button,
  Checkbox,
  Container,
  Field,
  Grid,
  Heading,
  Input,
  Text,
  VStack,
} from "@chakra-ui/react";
import { type FormEvent, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { TestAccounts } from "@/components/TestAccounts";
import { toastStore } from "@/components/toaster";
import { useAuth } from "@/contexts/AuthContext";

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectState = location.state as
    | { from?: string; message?: string }
    | undefined;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login(email, password, remember);
      const destination = redirectState?.from ?? "/listings";
      toastStore.create({
        title: "Signed in successfully",
        type: "success",
        duration: 3000,
      });
      navigate(destination, { replace: true });
    } catch {
      setError("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      bgGradient="to-br"
      gradientFrom="lake.700"
      gradientVia="lake.600"
      gradientTo="lake.500"
      display="flex"
      justifyContent="center"
      px="6"
      py={{ base: "12", md: "20" }}
    >
      <Container maxW="3xl">
        <Grid
          templateColumns={{ base: "1fr", md: "1fr 320px" }}
          gap="8"
          alignItems="start"
        >
          <Box bg="white" borderRadius="xl" shadow="xl" p="8">
            <VStack gap="6" align="stretch">
              <Box textAlign="center">
                <Heading as="h2" size="xl" color="fg" mb="1">
                  Sign in
                </Heading>
                <Text fontSize="sm" color="fg.muted">
                  Enter your credentials to continue
                </Text>
              </Box>

              {redirectState?.message && (
                <Box
                  bg="blue.50"
                  border="1px solid"
                  borderColor="blue.200"
                  borderRadius="md"
                  px="4"
                  py="3"
                >
                  <Text fontSize="sm" color="blue.700">
                    {redirectState.message}
                  </Text>
                </Box>
              )}

              {error && (
                <Box
                  bg="red.50"
                  border="1px solid"
                  borderColor="red.200"
                  borderRadius="md"
                  px="4"
                  py="3"
                >
                  <Text fontSize="sm" color="red.600">
                    {error}
                  </Text>
                </Box>
              )}

              <form onSubmit={handleSubmit}>
                <VStack gap="4" align="stretch">
                  <Field.Root>
                    <Field.Label fontSize="sm" fontWeight="medium" color="fg">
                      Email
                    </Field.Label>
                    <Input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      required
                      size="lg"
                    />
                  </Field.Root>

                  <Field.Root>
                    <Field.Label fontSize="sm" fontWeight="medium" color="fg">
                      Password
                    </Field.Label>
                    <Input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      required
                      size="lg"
                    />
                  </Field.Root>

                  <Checkbox.Root
                    checked={remember}
                    onCheckedChange={(e) => setRemember(!!e.checked)}
                    size="sm"
                  >
                    <Checkbox.HiddenInput />
                    <Checkbox.Control />
                    <Checkbox.Label fontSize="sm" color="fg.muted">
                      Stay logged in on this computer
                    </Checkbox.Label>
                  </Checkbox.Root>

                  <Button
                    type="submit"
                    bg="accent.solid"
                    color="accent.contrast"
                    size="lg"
                    width="full"
                    fontWeight="semibold"
                    loading={loading}
                    _hover={{ opacity: 0.92 }}
                  >
                    Sign in
                  </Button>
                </VStack>
              </form>
            </VStack>
          </Box>

          <Box display={{ base: "none", md: "block" }}>
            <TestAccounts />
          </Box>
        </Grid>
      </Container>
    </Box>
  );
}
