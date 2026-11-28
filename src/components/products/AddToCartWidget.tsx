'use client';

import { useState } from 'react';
import { Minus, Plus, ShoppingCart, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatPrice } from '@/lib/formatPrice';
import { toast } from 'sonner';
import { useAddToCart } from '@/hooks/useCartMutations';
import axios from 'axios';

interface AddToCartWidgetProps {
  productId: string;
  productName: string;
  price: number;
  stock: number;
}

export default function AddToCartWidget({
  productId,
  productName,
  price,
  stock,
}: AddToCartWidgetProps) {
  const [quantity, setQuantity] = useState(1);

  const { mutateAsync: addToCart, isPending } = useAddToCart();

  const isOutOfStock = stock === 0;
  const isMinusDisabled = quantity <= 1;
  const isPlusDisabled = quantity >= stock;

  const currentTotalCents = price * quantity;

  const handleIncrease = () => {
    if (quantity < stock) setQuantity((prev) => prev + 1);
  };

  const handleDecrease = () => {
    if (quantity > 1) setQuantity((prev) => prev - 1);
  };

  const handleAddToCart = async () => {
    if (quantity > stock || quantity < 1) return;

    try {
      await addToCart({ productId, quantity });

      toast.success(`Successfully added ${quantity}x ${productName} to cart!`);
      setQuantity(1);
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 422) {
        toast.error(error.response.data.message);
      } else {
        toast.error('Failed to add items to cart. Please try again.');
      }
    }
  };

  if (isOutOfStock) {
    return (
      <Button
        disabled
        className="h-14 w-full bg-slate-200 text-slate-500 dark:bg-slate-800 dark:text-slate-500"
      >
        Out of Stock
      </Button>
    );
  }

  return (
    <div className="flex flex-col gap-5 mt-4">
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
            Total Price
          </span>
          <span className="text-2xl font-bold text-teal-600 dark:text-teal-400 transition-all">
            {formatPrice(currentTotalCents)}
          </span>
        </div>

        <div className="flex items-center rounded-xl border border-slate-200 bg-white p-1 shadow-sm dark:border-slate-800 dark:bg-slate-950">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleDecrease}
            disabled={isMinusDisabled}
            className="h-10 w-10 text-slate-600 hover:bg-slate-100 hover:text-teal-600 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <Minus className="h-4 w-4" />
          </Button>

          <span className="w-12 text-center text-base font-semibold text-slate-900 dark:text-white">
            {quantity}
          </span>

          <Button
            variant="ghost"
            size="icon"
            onClick={handleIncrease}
            disabled={isPlusDisabled}
            className="h-10 w-10 text-slate-600 hover:bg-slate-100 hover:text-teal-600 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <Button
        size="lg"
        onClick={handleAddToCart}
        disabled={isPending}
        className="h-14 w-full bg-teal-600 text-base font-semibold text-white transition-all hover:bg-teal-700 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400 shadow-lg shadow-teal-900/10"
      >
        {isPending ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Adding to Cart...
          </>
        ) : (
          <>
            <ShoppingCart className="mr-2 h-5 w-5" />
            Add to Cart
          </>
        )}
      </Button>
    </div>
  );
}
