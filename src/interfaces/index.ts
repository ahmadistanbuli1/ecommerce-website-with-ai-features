export interface AuthUserDTO {
  id: string;
  email: string;
  name: string | null;
  imageUrl: string | null;
  role: 'ADMIN' | 'CUSTOMER';
  cartItemsCount: number;
  wishlistItemsCount: number;
  wishlistProductIds: string[];
}

export interface SyncUserResponse {
  user: AuthUserDTO;
}

// Product Section
export interface NutritionalInfo {
  calories?: number;
  protein?: string;
  caffeine?: string;
  sugar?: string;
}

export interface ProductDTO {
  id: string;
  name: string;
  shortDescription: string;
  description: string | null;
  category: string;
  tags: string[];
  nutritionalInfo: NutritionalInfo | null;
  price: number;
  stock: number;
  imageUrl: string;
  isActive: boolean;
}

export interface GetProductsResponse {
  products: ProductDTO[];
}

export interface BudgetItemDTO {
  id: string;
  productId: string;
  quantity: number;
  priceAtSuggestion: number;
  aiReasoning: string;
  isApproved: boolean;
  product: ProductDTO;
}

export interface BudgetPlanDTO {
  id: string;
  userId: string;
  title: string;
  promptContext: string;
  maxBudget: number;
  status: 'DRAFT' | 'APPLIED_TO_CART' | 'ARCHIVED';
  items: BudgetItemDTO[];
}

export interface MoveBundleRequestDTO {
  planId: string;
  approvedItemIds: string[];
}

export interface MoveBundleResponseDTO {
  message: string;
}

export interface AddToCartRequestDTO {
  productId: string;
  quantity: number;
}

export interface CartItemProductDTO {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  stock: number;
}

export interface CartItemDTO {
  id: string;
  cartId: string;
  productId: string;
  quantity: number;
  product: CartItemProductDTO;
}

export interface CartDTO {
  id: string;
  userId: string;
  items: CartItemDTO[];
}

export interface UpdateCartItemRequestDTO {
  productId: string;
  quantity: number;
}

// Wishlist Section
export interface WishlistProductDTO {
  id: string;
  name: string;
  shortDescription: string;
  category: string;
  price: number;
  stock: number;
  imageUrl: string;
  isActive: boolean;
}

export interface WishlistItemDTO {
  id: string;
  productId: string;
  createdAt: string;
  product: WishlistProductDTO;
}

export interface GetWishlistResponseDTO {
  items: WishlistItemDTO[];
}

export interface ToggleWishlistResponseDTO {
  wishlisted: boolean;
  message: string;
}
