'use client';

import { TOTAL_DAYS } from '@/lib/types';

interface CompletionProps {
  habitName: string | null;
  markedDaysCount: number;
}

export function Completion({ habitName, markedDaysCount }: CompletionProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12">
      <div className="w-full max-w-sm space-y-8 text-center motion-safe:animate-fade-in">
        <div className="space-y-6">
          <p className="text-stone-600 dark:text-stone-400 leading-relaxed">
            You showed up long enough for this to matter.
          </p>

          {habitName && (
            <p className="text-stone-400 dark:text-stone-500 text-sm">
              {habitName}
            </p>
          )}

          <p className="text-stone-300 dark:text-stone-600 text-xs">
            {markedDaysCount} of {TOTAL_DAYS} days marked
          </p>
        </div>
      </div>
    </div>
  );
}
