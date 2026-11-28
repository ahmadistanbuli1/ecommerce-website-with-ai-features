'use client';

import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';

import { useBudgetSheet } from '@/store/useBudgetSheet';
import { useGenerateBudget } from '@/hooks/useGenerateBudget';
import type { BudgetFormValues } from '@/validations/budget.schema';
import type { BudgetPlanDTO } from '@/interfaces';

import AIFormView from './AIFormView';
import AIResultsView from './AIResultsView';
import { useMoveBundleToCart } from '@/hooks/useMoveBundleToCart';

export default function AIBudgetSheet() {
  const { isOpen, closeSheet } = useBudgetSheet();
  const { mutateAsync: generateBudget, isPending } = useGenerateBudget();
  const [activeView, setActiveView] = useState<'form' | 'results'>('form');
  const [plan, setPlan] = useState<BudgetPlanDTO | null>(null);

  const { mutateAsync: moveBundle, isPending: isMoving } =
    useMoveBundleToCart();
  const handleOpenChange = (open: boolean) => {
    if (!open) {
      closeSheet();
      setTimeout(() => {
        setActiveView('form');
        setPlan(null);
      }, 300);
    }
  };

  const handleFormSubmit = async (data: BudgetFormValues) => {
    try {
      const newPlan = await generateBudget(data);
      setPlan(newPlan);
      setActiveView('results');
    } catch (error) {
      console.error('Failed to generate budget:', error);
    }
  };

  const handleMoveToCart = async (approvedItemIds: string[]) => {
    if (!plan) return;

    try {
      await moveBundle({
        planId: plan.id,
        approvedItemIds,
      });

      closeSheet();
    } catch (error) {
      console.error('Failed to move bundle to cart:', error);
    } finally {
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={handleOpenChange}>
      <SheetContent
        side="right"
        className="flex w-full flex-col border-l-teal-500/20 p-0 sm:max-w-md dark:border-l-teal-400/10"
      >
        <SheetHeader className="border-b border-slate-100 p-6 pb-4 dark:border-slate-800">
          <SheetTitle className="flex items-center gap-2 text-teal-700 dark:text-teal-400">
            <Sparkles className="h-5 w-5" />
            {activeView === 'form' ? 'AI Budget Planner' : 'Your Smart Bundle'}
          </SheetTitle>
        </SheetHeader>

        {activeView === 'form' && (
          <AIFormView onSubmit={handleFormSubmit} isPending={isPending} />
        )}

        {activeView === 'results' && plan && (
          <AIResultsView
            isMoving={isMoving}
            plan={plan}
            onReset={() => setActiveView('form')}
            onMoveToCart={handleMoveToCart}
          />
        )}
      </SheetContent>
    </Sheet>
  );
}
