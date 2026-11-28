"use client"

import { useQuery } from "@tanstack/react-query";
import { authService } from "@/services/auth.service";
import { AuthUserDTO } from "@/interfaces";
import { useAuth } from "@clerk/nextjs";

export const AUTH_USER_QUERY_KEY = ["auth-user"] as const;

export function useAuthUser() {
  const { isSignedIn, userId } = useAuth();

  return useQuery<AuthUserDTO, Error>({
    queryKey: [...AUTH_USER_QUERY_KEY, userId],
    queryFn: authService.syncAndGetCurrentUser,
    enabled: Boolean(isSignedIn),
    staleTime: 1000 * 60 * 5, 
  });
}
