import { z } from "zod";

export const budgetFormSchema = z.object({
  budget: z
    .number({ error: "Budget must be a valid number" })
    .min(50, "Minimum budget is $50")
    .max(10000, "Maximum budget is $10,000"),

  categories: z
    .array(z.string())
    .min(1, "Please select at least one category")
    .max(3, "You can select up to 3 categories"),

  prompt: z
    .string()
    .min(10, "Please provide a bit more detail (min 10 characters)")
    .max(500, "Description is too long (max 500 characters)"),
});

export type BudgetFormValues = z.infer<typeof budgetFormSchema>;
