'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@clerk/nextjs';
import { ShoppingCart, Loader2, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatPrice } from '@/lib/formatPrice';
import type { ProductDTO } from '@/interfaces';
import { useAddToCart } from '@/hooks/useCartMutations';
import { useAuthUser } from '@/hooks/useAuthUser';
import { useToggleWishlist } from '@/hooks/useWishlist';
import { toast } from 'sonner';
import axios from 'axios';

interface ProductProps {
  product: ProductDTO & { stock: number };
}

const Product = ({ product }: ProductProps) => {
  const router = useRouter();
  const { isSignedIn } = useAuth();
  const { data: dbUser } = useAuthUser();

  const { mutateAsync: addToCart, isPending } = useAddToCart();
  const { mutateAsync: toggleWishlist, isPending: isTogglingWishlist } =
    useToggleWishlist();

  const isOutOfStock = product.stock === 0;
  const isWishlisted =
    dbUser?.wishlistProductIds?.includes(product.id) ?? false;

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (isOutOfStock) return;

    try {
      await addToCart({ productId: product.id, quantity: 1 });
      toast.success(`Added ${product.name} to cart!`);
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 422) {
        toast.error(error.response.data.error ?? error.response.data.message);
      } else {
        toast.error('Failed to add to cart.');
      }
    }
  };

  const handleToggleWishlist = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isSignedIn) {
      router.push('/sign-in');
      return;
    }

    try {
      const res = await toggleWishlist(product.id);
      toast.success(
        res.wishlisted
          ? `Added ${product.name} to wishlist`
          : `Removed ${product.name} from wishlist`,
      );
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        router.push('/sign-in');
        return;
      }
      toast.error('Failed to update wishlist.');
    }
  };

  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-teal-500/40 hover:shadow-lg hover:shadow-teal-900/5 dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-teal-400/30">
      <Link
        href={`/products/${product.id}`}
        className="absolute inset-0 z-0 rounded-2xl outline-none ring-teal-500 focus-visible:ring-2"
        aria-label={`View details of ${product.name}`}
      />

      <div className="relative aspect-4/3 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        <span className="absolute left-3 top-3 z-10 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-teal-700 backdrop-blur-xs dark:bg-slate-950/85 dark:text-teal-300">
          {product.category}
        </span>

        <button
          type="button"
          onClick={handleToggleWishlist}
          disabled={isTogglingWishlist}
          aria-label={
            isWishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          className="absolute right-3 top-3 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-slate-600 shadow-xs backdrop-blur-xs transition-all hover:scale-105 hover:bg-white disabled:cursor-not-allowed disabled:opacity-60 dark:bg-slate-950/85 dark:text-slate-300 dark:hover:bg-slate-950"
        >
          {isTogglingWishlist ? (
            <Loader2 className="h-4 w-4 animate-spin text-rose-500" />
          ) : (
            <Heart
              className={`h-4 w-4 transition-colors ${
                isWishlisted
                  ? 'fill-rose-500 text-rose-500'
                  : 'hover:text-rose-500'
              }`}
            />
          )}
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-1 text-base font-bold text-slate-900 transition-colors group-hover:text-teal-600 dark:text-white dark:group-hover:text-teal-400">
          {product.name}
        </h3>

        <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          {product.shortDescription}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {product.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="relative z-10 rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
            >
              #{tag}
            </span>
          ))}
        </div>

        <div className="relative z-10 mt-5 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800/80">
          <div>
            <span className="block text-xs text-slate-400">Price</span>
            <span className="text-lg font-extrabold text-slate-900 dark:text-white">
              {formatPrice(product.price)}
            </span>
          </div>

          <Button
            size="sm"
            onClick={handleAddToCart}
            disabled={isPending || isOutOfStock}
            className="cursor-pointer bg-teal-600 text-white hover:bg-teal-700 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
          >
            {isPending ? (
              <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
            ) : (
              <ShoppingCart className="mr-1.5 h-3.5 w-3.5" />
            )}
            <span>{isOutOfStock ? 'Out of Stock' : 'Add'}</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Product;
