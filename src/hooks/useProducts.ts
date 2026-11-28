'use client';

import { useQuery } from '@tanstack/react-query';
import { productService } from '@/services/product.service';
import type { ProductDTO } from '@/interfaces';

export const PRODUCTS_QUERY_KEY = ['products'] as const;

export function useProducts(initialData?: ProductDTO[]) {
  return useQuery<ProductDTO[], Error>({
    queryKey: PRODUCTS_QUERY_KEY,
    queryFn: productService.getAllProducts,
    initialData,
    staleTime: 1000 * 60 * 5,
  });
}
