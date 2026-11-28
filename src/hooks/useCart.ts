"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useAuth } from "@clerk/nextjs";

export const CART_QUERY_KEY = ["user-cart"] as const;

export function useCart() {
  const { isSignedIn, userId } = useAuth();

  return useQuery({
    queryKey: [...CART_QUERY_KEY, userId],
    queryFn: async () => {
      const { data } = await axios.get("/api/cart");
      return data.cart;
    },
    enabled: Boolean(isSignedIn),
  });
}
