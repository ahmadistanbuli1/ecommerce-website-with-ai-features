"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { cartService } from "@/services/cart.service";
import { CART_QUERY_KEY } from "./useCart";
import { AUTH_USER_QUERY_KEY } from "./useAuthUser";
import { ICartService } from "@/interfaces/cart.interface.service";

export const useClearCart = (service: ICartService = cartService) => {
  const queryClient = useQueryClient();
  return useMutation<{ message: string }, Error, void>({
    mutationFn: () => service.clearCart(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CART_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: AUTH_USER_QUERY_KEY });
    },
  });
};
