import axios from 'axios';
import type { IWishlistService } from '@/interfaces/wishlist.interface.service';
import type {
  GetWishlistResponseDTO,
  ToggleWishlistResponseDTO,
} from '@/interfaces';

export class AxiosWishlistService implements IWishlistService {
  async getWishlist(): Promise<GetWishlistResponseDTO> {
    const { data } = await axios.get<GetWishlistResponseDTO>('/api/wishlist');
    return data;
  }

  async toggleWishlistItem(
    productId: string,
  ): Promise<ToggleWishlistResponseDTO> {
    const { data } = await axios.post<ToggleWishlistResponseDTO>(
      '/api/wishlist/toggle',
      { productId },
    );
    return data;
  }
}

export const wishlistService: IWishlistService = new AxiosWishlistService();
