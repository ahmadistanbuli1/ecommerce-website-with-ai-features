"use client";

import { useState } from "react";
import Image from "next/image";
import {
  CheckCircle2,
  Circle,
  ShoppingCart,
  ArrowLeft,
  Bot,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { formatPrice } from "@/lib/formatPrice";
import type { BudgetPlanDTO } from "@/interfaces";

interface AIResultsViewProps {
  plan: BudgetPlanDTO;
  onReset: () => void;
  onMoveToCart: (approvedItemIds: string[]) => Promise<void>;
  isMoving: boolean;
}

export default function AIResultsView({
  plan,
  onReset,
  onMoveToCart,
  isMoving,
}: AIResultsViewProps) {
  const [approvedIds, setApprovedIds] = useState<string[]>(
    plan.items.map((item) => item.id),
  );

  const toggleApproval = (itemId: string) => {
    setApprovedIds((prev) =>
      prev.includes(itemId)
        ? prev.filter((id) => id !== itemId)
        : [...prev, itemId],
    );
  };

  const totalApprovedCents = plan.items
    .filter((item) => approvedIds.includes(item.id))
    .reduce((sum, item) => sum + item.priceAtSuggestion * item.quantity, 0);

  const spendPercentage = Math.min(
    (totalApprovedCents / plan.maxBudget) * 100,
    100,
  );

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-slate-100 bg-slate-50/50 p-6 dark:border-slate-800 dark:bg-slate-900/50">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-sm font-semibold text-slate-900 dark:text-white">
            Target: {formatPrice(plan.maxBudget)}
          </span>
          <span className="text-sm font-bold text-teal-600 dark:text-teal-400">
            Total: {formatPrice(totalApprovedCents)}
          </span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
          <div
            className="h-full bg-teal-500 transition-all duration-500 ease-out"
            style={{ width: `${spendPercentage}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
          {approvedIds.length} items approved out of {plan.items.length}{" "}
          proposed.
        </p>
      </div>

      <ScrollArea className="flex-1 px-6 py-4">
        <div className="space-y-4">
          {plan.items.map((item) => {
            const isApproved = approvedIds.includes(item.id);

            return (
              <div
                key={item.id}
                className={`relative flex flex-col gap-3 rounded-2xl border p-4 transition-all ${
                  isApproved
                    ? "border-teal-500/30 bg-teal-50/30 dark:border-teal-400/20 dark:bg-teal-950/20"
                    : "border-slate-200 bg-white opacity-60 grayscale-50 dark:border-slate-800 dark:bg-slate-950"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800">
                    <Image
                      src={item.product.imageUrl}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="line-clamp-1 text-sm font-semibold text-slate-900 dark:text-white">
                      {item.product.name}
                    </h4>
                    <p className="mt-0.5 text-sm font-bold text-teal-700 dark:text-teal-400">
                      {formatPrice(item.priceAtSuggestion)}{" "}
                      <span className="text-xs font-normal text-slate-500">
                        x{item.quantity}
                      </span>
                    </p>
                  </div>
                  <button
                    onClick={() => toggleApproval(item.id)}
                    className="shrink-0 text-teal-600 transition-colors hover:text-teal-700 dark:text-teal-400"
                  >
                    {isApproved ? (
                      <CheckCircle2 className="h-6 w-6" />
                    ) : (
                      <Circle className="h-6 w-6 text-slate-300 dark:text-slate-600" />
                    )}
                  </button>
                </div>

                <div className="rounded-lg bg-white/60 p-3 text-[13px] leading-relaxed text-slate-600 dark:bg-slate-900/60 dark:text-slate-300">
                  <div className="mb-1 flex items-center gap-1.5 font-medium text-slate-800 dark:text-slate-200">
                    <Bot className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
                    <span>AI Reasoning:</span>
                  </div>
                  {item.aiReasoning}
                </div>
              </div>
            );
          })}
        </div>
      </ScrollArea>

      <div className="flex items-center gap-3 border-t border-slate-100 bg-white p-6 dark:border-slate-800 dark:bg-slate-950">
        <Button
          variant="outline"
          onClick={onReset}
          className="px-3"
          aria-label="Start over"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <Button
          onClick={() => onMoveToCart(approvedIds)}
          disabled={approvedIds.length === 0 || isMoving}
          className="flex-1 bg-teal-600 text-white shadow-sm hover:bg-teal-700 dark:bg-teal-500 dark:text-slate-950"
        >
          {isMoving ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Moving Items...
            </>
          ) : (
            <>
              <ShoppingCart className="mr-2 h-4 w-4" />
              Move {approvedIds.length} Items to Cart
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
