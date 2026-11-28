'use client';

import { ShoppingBag, Loader2, Trash2 } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { toast } from 'sonner';

import { useCartSheet } from '@/store/useCartSheet';
import { useCart } from '@/hooks/useCart';
import { useClearCart } from '@/hooks/useClearCart';
import { formatPrice } from '@/lib/formatPrice';
import CartItemCard from './CartItemCard';
import type { CartItemDTO } from '@/interfaces';
import { useCheckout } from '@/hooks/useCheckout';

export default function CartSheet() {
  const { isOpen, closeSheet } = useCartSheet();

  const { data: cart, isLoading } = useCart();

  const { mutateAsync: clearCart, isPending: isClearing } = useClearCart();

  const items = cart?.items || [];

  const { mutateAsync: checkout, isPending: isCheckingOut } = useCheckout();

  const cartTotalCents = items.reduce(
    (sum: number, item: CartItemDTO) =>
      sum + item.product.price * item.quantity,
    0,
  );

  const handleClearCart = async () => {
    if (items.length === 0 || isClearing) return;

    try {
      await clearCart();
      toast.success('Cart cleared successfully!');
    } catch {
      toast.error('Failed to clear cart.');
    }
  };

  const handleCheckout = async () => {
    try {
      await checkout();
    } catch {
      toast.error('Failed to initiate checkout. Please try again.');
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && closeSheet()}>
      <SheetContent className="flex w-full flex-col border-l-teal-500/20 p-0 sm:max-w-md dark:border-l-teal-400/10">
        <SheetHeader className="flex flex-row items-center justify-between border-b border-slate-100 p-6 pb-4 dark:border-slate-800">
          <SheetTitle className="flex items-center gap-2 text-teal-700 dark:text-teal-400 mt-2">
            <ShoppingBag className="h-5 w-5" />
            Your Cart ({items.length})
          </SheetTitle>

          {items.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClearCart}
              disabled={isClearing}
              className="h-8 px-3 text-xs text-red-500 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/30"
            >
              {isClearing ? (
                <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
              ) : (
                <Trash2 className="mr-1.5 h-3.5 w-3.5" />
              )}
              Clear All
            </Button>
          )}
        </SheetHeader>

        <ScrollArea className="flex-1 px-6 py-4">
          {isLoading ? (
            <div className="flex h-full items-center justify-center py-12">
              <Loader2 className="h-6 w-6 animate-spin text-teal-600" />
            </div>
          ) : items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center text-slate-500">
              <div className="rounded-full bg-slate-100 p-6 dark:bg-slate-800/50 mb-4">
                <ShoppingBag className="h-10 w-10 text-slate-400 dark:text-slate-500" />
              </div>
              <p className="text-lg font-medium text-slate-900 dark:text-white">
                Your cart is empty
              </p>
              <p className="text-sm mt-1">
                Looks like you havent added anything yet.
              </p>
              <Button
                variant="outline"
                className="mt-6 border-teal-200 text-teal-700 hover:bg-teal-50 dark:border-teal-900 dark:text-teal-400 dark:hover:bg-teal-950/30"
                onClick={closeSheet}
              >
                Continue Shopping
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item: CartItemDTO) => (
                <CartItemCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </ScrollArea>

        {items.length > 0 && (
          <div className="border-t border-slate-100 bg-slate-50/50 p-6 dark:border-slate-800 dark:bg-slate-900/50">
            <div className="mb-4 flex items-center justify-between text-lg font-bold">
              <span className="text-slate-900 dark:text-white">Total:</span>
              <span className="text-teal-600 dark:text-teal-400">
                {formatPrice(cartTotalCents)}
              </span>
            </div>
            <Button
              className="h-14 w-full bg-slate-900 text-base font-semibold text-white shadow-lg hover:bg-teal-600 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
              disabled={isCheckingOut}
              onClick={handleCheckout}
            >
              {isCheckingOut ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Preparing Checkout...
                </>
              ) : (
                'Proceed to Checkout'
              )}
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
