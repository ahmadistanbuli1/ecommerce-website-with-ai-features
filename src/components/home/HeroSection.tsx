'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, CheckCircle2, Wallet } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useBudgetSheet } from '@/store/useBudgetSheet';

export default function HeroSection() {
  const openSheet = useBudgetSheet((state) => state.openSheet);
  const handleScrollToProducts = () => {
    const section = document.getElementById('products-section');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative overflow-hidden py-16 sm:py-24">
      <div className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-teal-500/10 blur-3xl dark:bg-teal-500/5" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="flex flex-col items-start text-left"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-500/20 bg-teal-500/10 px-3.5 py-1.5 text-xs font-semibold text-teal-700 dark:border-teal-400/20 dark:bg-teal-400/10 dark:text-teal-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>AI-Powered Smart Shopping</span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
              Build Your Dream Setup{' '}
              <span className="bg-linear-to-r from-teal-600 to-teal-400 bg-clip-text text-transparent">
                Within Your Budget.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              Stop guessing prices and comparing endless tabs. Tell our AI your
              exact budget and goals, and get a tailored bundle of real in-stock
              products ready for your cart in seconds.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button
                size="lg"
                onClick={openSheet}
                className="cursor-pointer bg-teal-600 text-white shadow-md shadow-teal-600/20 transition-all hover:bg-teal-700 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
              >
                <Sparkles className="mr-2 h-4 w-4" />
                <span>Launch AI Budget Planner</span>
              </Button>

              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={handleScrollToProducts}
                className="cursor-pointer border-slate-300 hover:border-teal-500/50 hover:bg-teal-500/5 hover:text-teal-700 dark:border-slate-800 dark:hover:border-teal-400/40 dark:hover:text-teal-300"
              >
                <span>Browse Products</span>
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
            className="relative mx-auto w-full max-w-lg lg:max-w-none"
          >
            <div className="relative aspect-4/3 w-full overflow-hidden rounded-3xl border border-teal-500/20 bg-slate-100 shadow-2xl shadow-teal-900/10 dark:border-teal-400/15 dark:bg-slate-900">
              <Image
                src="https://images.unsplash.com/photo-1593062096033-9a26b09da705?auto=format&fit=crop&w=1000&q=85"
                alt="Minimalist developer workspace setup"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-linear-to-t from-slate-950/30 via-transparent to-transparent" />
            </div>

            <motion.div
              initial={{ opacity: 0, x: -15, y: -8 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.45, delay: 0.35 }}
              className="absolute -left-4 -top-6 z-10 flex items-center gap-3.5 rounded-2xl border border-teal-500/25 bg-white/85 p-4 shadow-xl backdrop-blur-md dark:border-teal-400/20 dark:bg-slate-900/85 sm:-left-6"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/15 text-teal-600 dark:text-teal-400">
                <Wallet className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Target Budget
                </p>
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  $467.00{' '}
                  <span className="text-xs font-normal text-teal-600 dark:text-teal-400">
                    / $500.00
                  </span>
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 15, y: 8 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.45, delay: 0.5 }}
              className="absolute -bottom-6 -right-4 z-10 flex items-center gap-3.5 rounded-2xl border border-teal-500/25 bg-white/85 p-4 shadow-xl backdrop-blur-md dark:border-teal-400/20 dark:bg-slate-900/85 sm:-right-6"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-600 text-white dark:bg-teal-500 dark:text-slate-950">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  AI Bundle Status
                </p>
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  4 Items Matched
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
