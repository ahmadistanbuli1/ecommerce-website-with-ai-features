"use client";

import { motion } from "framer-motion";
import { SlidersHorizontal, Sparkles, ShoppingBag } from "lucide-react";

const STEPS = [
  {
    icon: SlidersHorizontal,
    title: "1. Set Your Budget & Goals",
    description:
      "Open the AI Planner from the navbar, enter your maximum budget, and describe what you want to build or achieve.",
  },
  {
    icon: Sparkles,
    title: "2. Real-Stock AI Curation",
    description:
      "Our AI analyzes strictly in-stock products from our database, calculating the best combination without exceeding your limit.",
  },
  {
    icon: ShoppingBag,
    title: "3. Approve & Move to Cart",
    description:
      "Review the AI reasoning for each item, toggle what you want to keep, and transfer approved items straight to your cart.",
  },
] as const;

export default function AboutSection() {
  return ( 
    
    <section className="border-y border-slate-200/70 bg-white/50 py-16 dark:border-slate-800/70 dark:bg-slate-900/30">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="border-b-4 border-teal-600 w-fit mx-auto  text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            How AI Budget Planner Works
          </h2>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 sm:text-base">
            A smarter shopping workflow designed to maximize every dollar you
            spend.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.45, delay: index * 0.15 }}
                className="rounded-2xl border border-teal-500/15 bg-white p-6 shadow-xs transition-all hover:border-teal-500/35 hover:shadow-md dark:border-teal-400/10 dark:bg-slate-900/70"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-500/10 text-teal-600 dark:bg-teal-400/10 dark:text-teal-400">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
