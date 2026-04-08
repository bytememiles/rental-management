import {
  ChakraProvider,
  Flex,
  Spinner,
  ToastCloseTrigger,
  ToastDescription,
  Toaster,
  ToastRoot,
  ToastTitle,
} from "@chakra-ui/react";
import { Suspense } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { toastStore } from "./components/toaster";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { AppLayout } from "./layouts/AppLayout";
import { BusinessPage } from "./pages/BusinessPage";
import { ChallengePage } from "./pages/ChallengePage";
import { ListingDetailPage } from "./pages/ListingDetailPage";
import { ListingsPage } from "./pages/ListingsPage";
import { LoginPage } from "./pages/LoginPage";
import { TechStackPage } from "./pages/TechStackPage";
import { system } from "./theme";

function OwnerOrAdminRoute({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth();
  const location = useLocation();
  if (isLoading) return null;
  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{
          from: location.pathname + location.search,
          message: "Log in as an owner or operator to view listings.",
        }}
      />
    );
  }
  if (user.role !== "admin" && user.owner_id == null) {
    return <Navigate to="/" replace />;
  }
  return children;
}

export function App() {
  return (
    <ChakraProvider value={system}>
      <Toaster toaster={toastStore}>
        {(toast) => (
          <ToastRoot>
            <ToastTitle>{toast.title}</ToastTitle>
            <ToastDescription>{toast.description}</ToastDescription>
            <ToastCloseTrigger />
          </ToastRoot>
        )}
      </Toaster>
      <Suspense
        fallback={
          <Flex minH="100vh" align="center" justify="center">
            <Spinner size="xl" />
          </Flex>
        }
      >
        <BrowserRouter>
          <AuthProvider>
            <Routes>
              <Route element={<AppLayout />}>
                <Route path="/" element={<ChallengePage />} />
                <Route path="/business" element={<BusinessPage />} />
                <Route path="/tech-stack" element={<TechStackPage />} />
                <Route
                  path="/listings"
                  element={
                    <OwnerOrAdminRoute>
                      <ListingsPage />
                    </OwnerOrAdminRoute>
                  }
                />
                <Route
                  path="/listings/:id"
                  element={
                    <OwnerOrAdminRoute>
                      <ListingDetailPage />
                    </OwnerOrAdminRoute>
                  }
                />
                <Route path="/login" element={<LoginPage />} />
              </Route>
            </Routes>
          </AuthProvider>
        </BrowserRouter>
      </Suspense>
    </ChakraProvider>
  );
}
