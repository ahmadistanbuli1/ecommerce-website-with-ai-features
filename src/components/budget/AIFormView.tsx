"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Sparkles, Loader2 } from "lucide-react";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ErrorMessage } from "@/components/ui/error-message";

import {
  budgetFormSchema,
  type BudgetFormValues,
} from "@/validations/budget.schema";
import { AVAILABLE_CATEGORIES } from "@/constants/budget.constant";

interface AIFormViewProps {
  onSubmit: (data: BudgetFormValues) => Promise<void>;
  isPending: boolean;
}

export default function AIFormView({ onSubmit, isPending }: AIFormViewProps) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<BudgetFormValues>({
    resolver: zodResolver(budgetFormSchema),
    defaultValues: {
      budget: 500,
      categories: ["Electronics"],
      prompt: "",
    },
  });

  return (
    <ScrollArea className="flex-1 px-6 py-6">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="space-y-2">
          <Label
            htmlFor="budget"
            className="text-slate-700 dark:text-slate-300"
          >
            Max Budget (USD)
          </Label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
              $
            </span>
            <Input
              id="budget"
              type="number"
              placeholder="500"
              aria-invalid={!!errors.budget}
              className="pl-7 focus-visible:ring-teal-500"
              {...register("budget", { valueAsNumber: true })}
            />
          </div>
          <ErrorMessage message={errors.budget?.message} />
        </div>

        <div className="space-y-2">
          <Label className="text-slate-700 dark:text-slate-300">
            Target Categories
          </Label>
          <Controller
            name="categories"
            control={control}
            render={({ field }) => (
              <div className="flex flex-wrap gap-2">
                {AVAILABLE_CATEGORIES.map((category) => {
                  const isSelected = field.value.includes(category);
                  return (
                    <Badge
                      key={category}
                      variant={isSelected ? "default" : "outline"}
                      onClick={() => {
                        const newValue = isSelected
                          ? field.value.filter((v) => v !== category)
                          : [...field.value, category];
                        field.onChange(newValue);
                      }}
                      className={`cursor-pointer transition-colors ${
                        isSelected
                          ? "bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:text-slate-950"
                          : "hover:border-teal-500/50 hover:bg-teal-50 dark:hover:bg-teal-950/30"
                      }`}
                    >
                      {category}
                    </Badge>
                  );
                })}
              </div>
            )}
          />
          <ErrorMessage message={errors.categories?.message} />
        </div>

        <div className="space-y-2">
          <Label
            htmlFor="prompt"
            className="text-slate-700 dark:text-slate-300"
          >
            What are you looking for?
          </Label>
          <Textarea
            id="prompt"
            placeholder="e.g., I need a comfortable WFH setup focusing on a good chair..."
            aria-invalid={!!errors.prompt}
            className="min-h-30 resize-none focus-visible:ring-teal-500"
            {...register("prompt")}
          />
          <ErrorMessage message={errors.prompt?.message} />
        </div>

        <Button
          type="submit"
          disabled={isPending}
          className="w-full bg-teal-600 text-white hover:bg-teal-700 dark:bg-teal-500 dark:text-slate-950"
        >
          {isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Analyzing Catalog...
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" />
              Generate Smart Bundle
            </>
          )}
        </Button>
      </form>
    </ScrollArea>
  );
}
