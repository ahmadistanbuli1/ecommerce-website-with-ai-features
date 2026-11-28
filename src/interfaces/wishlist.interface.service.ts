import type {
  GetWishlistResponseDTO,
  ToggleWishlistResponseDTO,
} from '@/interfaces';

export interface IWishlistService {
  getWishlist(): Promise<GetWishlistResponseDTO>;
  toggleWishlistItem(productId: string): Promise<ToggleWishlistResponseDTO>;
}
