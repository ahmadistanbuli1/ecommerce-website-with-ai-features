import axios from 'axios';
import type { ICartService } from '../interfaces/cart.interface.service';
import type {
  AddToCartRequestDTO,
  MoveBundleRequestDTO,
  MoveBundleResponseDTO,
  UpdateCartItemRequestDTO,
} from '@/interfaces';

export class AxiosCartService implements ICartService {
  async moveBundleToCart(
    data: MoveBundleRequestDTO,
  ): Promise<MoveBundleResponseDTO> {
    const { data: response } = await axios.post<MoveBundleResponseDTO>(
      '/api/cart/bundle',
      data,
    );
    return response;
  }

  async addItemToCart(data: AddToCartRequestDTO) {
    const { data: response } = await axios.post<{ message: string }>(
      '/api/cart/items',
      data,
    );
    return response;
  }

  async updateItemQuantity(data: UpdateCartItemRequestDTO) {
    const { data: response } = await axios.put<{ message: string }>(
      '/api/cart/items',
      data,
    );
    return response;
  }

  async removeItemFromCart(productId: string) {
    const { data: response } = await axios.delete<{ message: string }>(
      `/api/cart/items?productId=${encodeURIComponent(productId)}`,
    );
    return response;
  }

  async clearCart() {
    const { data: response } = await axios.delete<{ message: string }>(
      '/api/cart',
    );
    return response;
  }

  async createCheckoutSession() {
    const { data: response } = await axios.post<{ url: string }>(
      '/api/checkout',
    );
    return response;
  }
}

export const cartService: ICartService = new AxiosCartService();
