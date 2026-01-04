import { useAuth } from "@/contexts/AuthContext";

export const useRole = () => {
  const { user } = useAuth();

  const isAdmin = user?.roles?.includes("ADMIN") ?? false;
  const isUser = user?.roles?.includes("USER") ?? false;

  return {
    isAdmin,
    isUser,
    canCreate: isAdmin,
    canEdit: isAdmin,
    canDelete: isAdmin,
  };
};
