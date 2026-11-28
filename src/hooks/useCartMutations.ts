'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { cartService } from '@/services/cart.service';
import { CART_QUERY_KEY } from './useCart';
import { AUTH_USER_QUERY_KEY } from './useAuthUser';
import type {
  AddToCartRequestDTO,
  UpdateCartItemRequestDTO,
} from '@/interfaces';
import type { ICartService } from '@/interfaces/cart.interface.service';

interface CartMutationResponse {
  message: string;
}

const useCartMutation = <TVariables>(
  mutationFn: (variables: TVariables) => Promise<CartMutationResponse>,
) => {
  const queryClient = useQueryClient();

  return useMutation<CartMutationResponse, Error, TVariables>({
    mutationFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CART_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: AUTH_USER_QUERY_KEY });
    },
  });
};

export const useAddToCart = (service: ICartService = cartService) =>
  useCartMutation<AddToCartRequestDTO>((data) => service.addItemToCart(data));

export const useUpdateCartItem = (service: ICartService = cartService) =>
  useCartMutation<UpdateCartItemRequestDTO>((data) =>
    service.updateItemQuantity(data),
  );

export const useRemoveCartItem = (service: ICartService = cartService) =>
  useCartMutation<string>((productId) => service.removeItemFromCart(productId));
