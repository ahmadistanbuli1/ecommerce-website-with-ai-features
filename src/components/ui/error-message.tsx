import { AlertCircle } from "lucide-react";

export function ErrorMessage({ message }: { message?: string }) {
  if (!message) return null;

  return (
    <div className="mt-1.5 flex items-center gap-1.5 text-[13px] font-medium text-red-600 dark:text-red-400">
      <AlertCircle className="h-3.5 w-3.5" />
      <span>{message}</span>
    </div>
  );
}
