import type {
  AddToCartRequestDTO,
  MoveBundleRequestDTO,
  MoveBundleResponseDTO,
  UpdateCartItemRequestDTO,
} from "@/interfaces";

export interface ICartService {
  moveBundleToCart(data: MoveBundleRequestDTO): Promise<MoveBundleResponseDTO>;
  addItemToCart(data: AddToCartRequestDTO): Promise<{ message: string }>;
  updateItemQuantity(
    data: UpdateCartItemRequestDTO,
  ): Promise<{ message: string }>;
  removeItemFromCart(productId: string): Promise<{ message: string }>;
  clearCart(): Promise<{ message: string }>;
  createCheckoutSession(): Promise<{ url: string }>;
}
