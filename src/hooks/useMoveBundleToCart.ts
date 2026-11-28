// import { useMutation, useQueryClient } from "@tanstack/react-query";
// import { cartService } from "@/services/cart.service";
// import { CART_QUERY_KEY } from "./useCart";
// import { AUTH_USER_QUERY_KEY } from "./useAuthUser";

// export const useMoveBundleToCart = () => {
//   const queryClient = useQueryClient();
//   return useMutation({
//     mutationFn: (data: { planId: string; approvedItemIds: string[] }) =>
//       cartService.postData(data.planId, data.approvedItemIds),

//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: CART_QUERY_KEY });
//       queryClient.invalidateQueries({ queryKey: AUTH_USER_QUERY_KEY });
//     },
//     onError: (error) => {},
//   });
// };

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { cartService } from '@/services/cart.service';
import { CART_QUERY_KEY } from './useCart';
import { AUTH_USER_QUERY_KEY } from './useAuthUser';
import type { MoveBundleRequestDTO, MoveBundleResponseDTO } from '@/interfaces';
import { ICartService } from '@/interfaces/cart.interface.service';

export const useMoveBundleToCart = (service: ICartService = cartService) => {
  const queryClient = useQueryClient();

  return useMutation<MoveBundleResponseDTO, Error, MoveBundleRequestDTO>({
    mutationFn: (data) => service.moveBundleToCart(data),

    onSuccess: (response) => {
      console.log('Success:', response.message);

      Promise.all([
        queryClient.invalidateQueries({ queryKey: CART_QUERY_KEY }),
        queryClient.invalidateQueries({ queryKey: AUTH_USER_QUERY_KEY }),
      ]);
    },
    onError: (error) => {
      console.error('Move to cart failed:', error);
    },
  });
};
