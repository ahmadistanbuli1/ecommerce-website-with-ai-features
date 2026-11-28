'use client';

import { motion, type Variants } from 'framer-motion';
import { CATEGORIES } from '@/data/categories';

interface CategorySectionProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  categoryCounts: Record<string, number>;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
};

export default function CategorySection({
  selectedCategory,
  onSelectCategory,
  categoryCounts,
}: CategorySectionProps) {
  return (
    <section className="pt-16 pb-8">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="border-b-4 border-teal-600 w-fit text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Shop by Category
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Select a category to filter the featured products below.
            </p>
          </div>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5"
        >
          {CATEGORIES.map((category) => {
            const Icon = category.icon;
            const isSelected = selectedCategory === category.id;
            const count = categoryCounts[category.id] ?? 0;

            return (
              <motion.button
                key={category.id}
                variants={itemVariants}
                type="button"
                onClick={() => onSelectCategory(category.id)}
                className={`group cursor-pointer flex flex-col items-start rounded-2xl border p-5 text-left transition-all duration-200 ${
                  isSelected
                    ? 'border-teal-600 bg-teal-500/10 shadow-sm shadow-teal-500/10 dark:border-teal-400 dark:bg-teal-400/10'
                    : 'border-slate-200/80 bg-white hover:border-teal-500/40 hover:bg-teal-500/5 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-teal-400/30'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                      isSelected
                        ? 'bg-teal-600 text-white dark:bg-teal-400 dark:text-slate-950'
                        : 'bg-slate-100 text-slate-600 group-hover:bg-teal-500/15 group-hover:text-teal-600 dark:bg-slate-800 dark:text-slate-300 dark:group-hover:text-teal-400'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    {count}
                  </span>
                </div>

                <h3 className="mt-4 font-semibold text-slate-900 dark:text-white">
                  {category.name}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs text-slate-500 dark:text-slate-400">
                  {category.description}
                </p>
              </motion.button>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
