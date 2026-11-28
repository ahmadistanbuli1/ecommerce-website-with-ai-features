import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronRight, Home, ShieldCheck, Truck } from 'lucide-react';

import { prisma } from '@/lib/prisma';
import { formatPrice } from '@/lib/formatPrice';

import StockStatus from '@/components/products/StockStatus';
import AddToCartWidget from '@/components/products/AddToCartWidget';

interface ProductDetailsPageProps {
  params: Promise<{ id: string }>;
}

const ProductDetailsPage = async ({ params }: ProductDetailsPageProps) => {
  const { id } = await params;

  const product = await prisma.product.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      price: true,
      category: true,
      tags: true,
      description: true,
      imageUrl: true,
      isActive: true,
      stock: true,
    },
  });

  if (!product || !product.isActive) notFound();

  return (
    <div className="min-h-screen bg-slate-50 pb-20 pt-8 dark:bg-slate-950">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <nav className="mb-8 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <Link
            href="/"
            className="flex items-center gap-1 hover:text-teal-600"
          >
            <Home className="h-4 w-4" />
          </Link>
          <ChevronRight className="h-4 w-4" />
          <Link href="/products" className="hover:text-teal-600">
            Products
          </Link>
          <ChevronRight className="h-4 w-4" />
          <span className="font-medium text-slate-900 dark:text-slate-200">
            {product.category}
          </span>
        </nav>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-4">
            <div className="relative aspect-square w-full overflow-hidden rounded-3xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
              <Image
                src={product.imageUrl}
                alt={product.name}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
                priority
              />
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold text-teal-800 dark:bg-teal-900/30 dark:text-teal-300">
                {product.category}
              </span>
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400"
                >
                  #{tag}
                </span>
              ))}
            </div>

            <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl dark:text-white">
              {product.name}
            </h1>
            <p className="mt-4 text-3xl font-bold text-teal-600 dark:text-teal-400">
              {formatPrice(product.price)}
            </p>

            <div className="mt-6 border-t border-slate-200 pt-6 dark:border-slate-800">
              <p className="leading-relaxed text-slate-600 dark:text-slate-300">
                {product.description}
              </p>
            </div>

            <div className="mt-6">
              <StockStatus stock={product.stock} />
            </div>

            <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/50">
              <div className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
                <Truck className="h-5 w-5 text-teal-500" />
                <span>Free standard shipping on orders over $50</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
                <ShieldCheck className="h-5 w-5 text-teal-500" />
                <span>2-year hardware warranty included</span>
              </div>
            </div>

            <AddToCartWidget
              productId={product.id}
              productName={product.name}
              price={product.price}
              stock={product.stock}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;
