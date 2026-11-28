import axios from 'axios';
import type { BudgetFormValues } from '@/validations/budget.schema';
import type { BudgetPlanDTO } from '@/interfaces';

// تحديد شكل استجابة الخادم (Response DTO)
interface GenerateBudgetResponse {
  plan: BudgetPlanDTO;
}

export const budgetService = {
  generatePlan: async (data: BudgetFormValues): Promise<BudgetPlanDTO> => {
    const response = await axios.post<GenerateBudgetResponse>(
      '/api/ai/budget',
      data,
    );

    return response.data.plan;
  },
};
