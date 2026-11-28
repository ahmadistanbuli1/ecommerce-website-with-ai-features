'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@clerk/nextjs';
import { wishlistService } from '@/services/wishlist.service';
import { AUTH_USER_QUERY_KEY } from './useAuthUser';
import type { IWishlistService } from '@/interfaces/wishlist.interface.service';
import type {
  GetWishlistResponseDTO,
  ToggleWishlistResponseDTO,
} from '@/interfaces';

export const WISHLIST_QUERY_KEY = ['wishlist'] as const;

export const useWishlist = (service: IWishlistService = wishlistService) => {
  const { isSignedIn, userId } = useAuth();

  return useQuery<GetWishlistResponseDTO, Error>({
    queryKey: [...WISHLIST_QUERY_KEY, userId],
    queryFn: () => service.getWishlist(),
    enabled: Boolean(isSignedIn),
  });
};

export const useToggleWishlist = (
  service: IWishlistService = wishlistService,
) => {
  const queryClient = useQueryClient();

  return useMutation<ToggleWishlistResponseDTO, Error, string>({
    mutationFn: (productId) => service.toggleWishlistItem(productId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: WISHLIST_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: AUTH_USER_QUERY_KEY });
    },
  });
};
