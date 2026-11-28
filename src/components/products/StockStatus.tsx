import { AlertCircle, CheckCircle2, XCircle } from "lucide-react";

interface StockStatusProps {
  stock: number;
}

const LOW_STOCK_THRESHOLD = 5;

export default function StockStatus({ stock }: StockStatusProps) {
  const isOutOfStock = stock === 0;
  const isLowStock = stock > 0 && stock <= LOW_STOCK_THRESHOLD;
  const isInStock = stock > LOW_STOCK_THRESHOLD;

  if (isOutOfStock) {
    return (
      <div className="flex items-center gap-2 text-sm font-medium text-red-600 dark:text-red-400">
        <XCircle className="h-4 w-4" />
        <span>Out of Stock</span>
      </div>
    );
  }

  if (isLowStock) {
    return (
      <div className="flex items-center gap-2 text-sm font-medium text-amber-600 dark:text-amber-500">
        <AlertCircle className="h-4 w-4" />
        <span>Only {stock} left in stock - order soon!</span>
      </div>
    );
  }

  if (isInStock) {
    return (
      <div className="flex items-center gap-2 text-sm font-medium text-teal-600 dark:text-teal-400">
        <CheckCircle2 className="h-4 w-4" />
        <span>In Stock ({stock} available)</span>
      </div>
    );
  }

  return null;
}
