import { useMemo } from "react";
import { useAuth } from "../contexts/AuthContext";

export function useRole() {
  const { user, isLoading } = useAuth();

  return useMemo(() => {
    const isAdmin = user?.role === "admin";
    const isOwner = Boolean(user?.owner_id);

    return {
      user,
      isLoading,
      isAdmin,
      isOwner,
    };
  }, [user, isLoading]);
}
