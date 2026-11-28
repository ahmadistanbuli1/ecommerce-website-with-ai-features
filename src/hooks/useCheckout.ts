"use client";
import { useMutation } from "@tanstack/react-query";
import type { ICartService } from "@/interfaces/cart.interface.service";
import { cartService } from "@/services/cart.service";

export const useCheckout = (service: ICartService = cartService) => {
  return useMutation<{ url: string }, Error, void>({
    mutationFn: () => service.createCheckoutSession(),
    onSuccess: (data) => {
      if (data.url) window.location.href = data.url;
    },
  });
};
