"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useProducts } from "@/hooks/useProducts";
import CategorySection from "./CategorySection";
import Product from "@/components/products/Product";

const MAX_HOME_PRODUCTS = 8;

const ProductsSection = () => {
  const { data: initialProducts = [], isLoading } = useProducts();

  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: initialProducts.length };
    for (const product of initialProducts) {
      counts[product.category] = (counts[product.category] ?? 0) + 1;
    }
    return counts;
  }, [initialProducts]);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === "All") return initialProducts;
    return initialProducts.filter((p) => p.category === selectedCategory);
  }, [initialProducts, selectedCategory]);

  const displayedProducts = filteredProducts.slice(0, MAX_HOME_PRODUCTS);

  return (
    <div id="products-section" className="scroll-mt-20">
      <CategorySection
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        categoryCounts={categoryCounts}
      />

      <section className="py-12">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                {selectedCategory === "All"
                  ? "Featured Products"
                  : `${selectedCategory} Collection`}
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {isLoading
                  ? "Loading curated products..."
                  : `Showing ${displayedProducts.length} of ${filteredProducts.length} items`}
              </p>
            </div>
          </div>

          {isLoading ? (
            <div
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
              aria-label="Loading products"
              aria-busy="true"
            >
              {Array.from({ length: 8 }).map((_, index) => (
                <div
                  key={index}
                  className="h-90 animate-pulse space-y-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/50"
                >
                  <div className="aspect-4/3 rounded-xl bg-slate-200 dark:bg-slate-800" />
                  <div className="h-4 w-3/4 rounded bg-slate-200 dark:bg-slate-800" />
                  <div className="h-3 w-full rounded bg-slate-200 dark:bg-slate-800" />
                  <div className="h-4 w-1/2 rounded bg-slate-200 dark:bg-slate-800" />
                </div>
              ))}
            </div>
          ) : (
            <motion.div
              key={selectedCategory}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              variants={{
                hidden: { opacity: 1 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.07 },
                },
              }}
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
            >
              <AnimatePresence mode="popLayout">
                {displayedProducts.map((product) => (
                  <motion.div
                    key={product.id}
                    variants={{
                      hidden: { opacity: 0, y: 12 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.35, ease: "easeOut" },
                      },
                    }}
                  >
                    <Product product={product} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}

          {!isLoading && initialProducts.length > MAX_HOME_PRODUCTS && (
            <div className="mt-14 flex flex-col items-center justify-center">
              <Link
                href="/products"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "group rounded-full border-teal-500/30 bg-white px-8 py-6 text-sm font-semibold text-slate-800 shadow-sm transition-all hover:border-teal-600 hover:bg-teal-600 hover:text-white dark:border-teal-400/25 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-teal-500 dark:hover:text-slate-950",
                )}
              >
                <span>Explore All {initialProducts.length} Products</span>
                <ArrowUpRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default ProductsSection;
