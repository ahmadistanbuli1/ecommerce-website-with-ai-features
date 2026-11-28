'use client';

import { useMutation } from '@tanstack/react-query';
import { budgetService } from '@/services/budget.service';
import type { BudgetFormValues } from '@/validations/budget.schema';
import type { BudgetPlanDTO } from '@/interfaces';

export function useGenerateBudget() {
  return useMutation<BudgetPlanDTO, Error, BudgetFormValues>({
    mutationFn: (data: BudgetFormValues) => budgetService.generatePlan(data),

    onSuccess: (data) => {
      console.log('[useGenerateBudget] Success:', data.title);
    },

    onError: (error) => {
      console.error('[useGenerateBudget] Error:', error);
    },
  });
}
