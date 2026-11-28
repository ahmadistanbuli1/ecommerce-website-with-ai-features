'use client';

import Image from 'next/image';
import { Minus, Plus, Trash2, Loader2, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatPrice } from '@/lib/formatPrice';
import { toast } from 'sonner';
import axios from 'axios';

import { useUpdateCartItem } from '@/hooks/useCartMutations';
import { useRemoveCartItem } from '@/hooks/useCartMutations';
import { CartItemDTO } from '@/interfaces';

interface CartItemCardProps {
  item: CartItemDTO;
}

export default function CartItemCard({ item }: CartItemCardProps) {
  const { product, quantity } = item;

  const { mutateAsync: updateItem, isPending: isUpdating } =
    useUpdateCartItem();
  const { mutateAsync: removeItem, isPending: isRemoving } =
    useRemoveCartItem();
  const isPending = isUpdating || isRemoving;

  const isPlusDisabled = quantity >= product.stock;
  const isMinusDisabled = quantity <= 1;
  const isOutOfStock = product.stock === 0;

  const handleIncrease = async () => {
    if (isPlusDisabled || isPending) return;
    try {
      await updateItem({ productId: product.id, quantity: quantity + 1 });
    } catch (error) {
      handleError(error, 'increase');
    }
  };

  const handleDecrease = async () => {
    if (isMinusDisabled || isPending) return;
    try {
      await updateItem({ productId: product.id, quantity: quantity - 1 });
    } catch (error) {
      handleError(error, 'decrease');
    }
  };

  const handleRemove = async () => {
    if (isPending) return;
    try {
      await removeItem(product.id);
      toast.success(`${product.name} removed from cart`);
    } catch {
      toast.error('Failed to remove item');
    }
  };

  const handleError = (error: unknown, action: string) => {
    if (axios.isAxiosError(error) && error.response?.status === 422) {
      toast.error(error.response.data.message);
    } else {
      toast.error(`Failed to ${action} quantity`);
    }
  };

  return (
    <div
      className={`group relative flex gap-4 rounded-xl border border-slate-200 bg-white p-3 transition-colors hover:border-teal-500/30 dark:border-slate-800 dark:bg-slate-900/50 ${isOutOfStock ? 'opacity-60 grayscale' : ''}`}
    >
      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-800">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h4 className="line-clamp-1 text-sm font-semibold text-slate-900 dark:text-white">
              {product.name}
            </h4>
            <span className="text-xs font-medium text-slate-500">
              {formatPrice(product.price)}
            </span>
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={handleRemove}
            disabled={isPending}
            className="h-7 w-7 text-slate-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/30"
            aria-label={`Remove ${product.name} from cart`}
          >
            {isRemoving ? (
              <Loader2 className="h-3 w-3 animate-spin" />
            ) : (
              <Trash2 className="h-4 w-4" />
            )}
          </Button>
        </div>

        {product.stock > 0 && product.stock <= 3 && (
          <div className="flex items-center gap-1 text-[10px] text-amber-600 mt-1">
            <AlertCircle className="h-3 w-3" />
            <span>Only {product.stock} left</span>
          </div>
        )}

        {isOutOfStock && (
          <span className="text-xs font-medium text-red-500 mt-1">
            Out of Stock
          </span>
        )}

        <div className="mt-2 flex items-center justify-between">
          {!isOutOfStock ? (
            <div className="flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 dark:border-slate-700 dark:bg-slate-950">
              <Button
                variant="ghost"
                size="icon"
                onClick={handleDecrease}
                disabled={isMinusDisabled || isPending}
                className="h-7 w-7 text-slate-600 hover:text-teal-600 dark:text-slate-400"
                aria-label="Decrease quantity"
              >
                <Minus className="h-3 w-3" />
              </Button>

              <span className="w-8 text-center text-xs font-semibold text-slate-900 dark:text-white">
                {isUpdating ? (
                  <Loader2 className="h-3 w-3 animate-spin mx-auto text-teal-600" />
                ) : (
                  quantity
                )}
              </span>

              <Button
                variant="ghost"
                size="icon"
                onClick={handleIncrease}
                disabled={isPlusDisabled || isPending}
                className="h-7 w-7 text-slate-600 hover:text-teal-600 dark:text-slate-400"
                aria-label="Increase quantity"
              >
                <Plus className="h-3 w-3" />
              </Button>
            </div>
          ) : (
            <div />
          )}

          <span className="text-sm font-bold text-teal-700 dark:text-teal-400">
            {formatPrice(product.price * quantity)}
          </span>
        </div>
      </div>
    </div>
  );
}
