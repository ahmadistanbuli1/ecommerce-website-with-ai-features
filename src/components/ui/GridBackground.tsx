import { cn } from '@/lib/utils';
import React from 'react';

interface GridBackgroundProps {
  children: React.ReactNode;
  className?: string;
}

export function GridBackground({ children, className }: GridBackgroundProps) {
  return (
    <div
      className={cn(
        'relative flex w-full flex-1 flex-col items-center justify-center overflow-hidden bg-white px-4 py-12 transition-colors duration-300 dark:bg-slate-950',
        className,
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0',
          '[background-size:40px_40px]',
          '[background-image:linear-gradient(to_right,rgba(20,184,166,0.14)_1px,transparent_1px),linear-gradient(to_bottom,rgba(20,184,166,0.14)_1px,transparent_1px)]',
          'dark:[background-image:linear-gradient(to_right,rgba(45,212,191,0.09)_1px,transparent_1px),linear-gradient(to_bottom,rgba(45,212,191,0.09)_1px,transparent_1px)]',
        )}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] dark:bg-slate-950"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal-500/10 blur-3xl dark:bg-teal-400/10"
      />

      <div className="relative z-10 flex w-full items-center justify-center">
        {children}
      </div>
    </div>
  );
}
