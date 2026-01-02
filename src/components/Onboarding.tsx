'use client';

import { useState, useCallback, FormEvent } from 'react';

interface OnboardingProps {
  onStart: (habitName?: string) => void;
}

export function Onboarding({ onStart }: OnboardingProps) {
  const [habitName, setHabitName] = useState('');
  const [isReady, setIsReady] = useState(false);

  const handleSubmit = useCallback((e: FormEvent) => {
    e.preventDefault();
    onStart(habitName.trim() || undefined);
  }, [habitName, onStart]);

  const handleSkip = useCallback(() => {
    onStart();
  }, [onStart]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12">
      <div className="w-full max-w-sm space-y-12">
        {!isReady ? (
          <div className="space-y-8 motion-safe:animate-fade-in">
            <div className="space-y-4">
              <h1 className="text-2xl font-normal text-stone-800 dark:text-stone-200">
                Sixty Six
              </h1>
              <p className="text-stone-500 dark:text-stone-400 leading-relaxed">
                Pick one thing. Show up for it across 66 days. Reach the end.
              </p>
              <p className="text-stone-400 dark:text-stone-500 text-sm">
                No streaks. No penalties. Progress only moves forward.
              </p>
            </div>
            <button
              onClick={() => setIsReady(true)}
              className="text-stone-700 dark:text-stone-300 hover:text-stone-900 dark:hover:text-stone-100 motion-safe:transition-colors"
            >
              Begin
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8 motion-safe:animate-fade-in">
            <div className="space-y-4">
              <label
                htmlFor="habit-name"
                className="block text-stone-600 dark:text-stone-400"
              >
                What&apos;s one thing you want to show up for this year?
              </label>
              <input
                id="habit-name"
                type="text"
                value={habitName}
                onChange={(e) => setHabitName(e.target.value)}
                placeholder="Optional"
                autoFocus
                className="w-full px-0 py-2 bg-transparent border-0 border-b border-stone-200 dark:border-stone-700
                  text-stone-800 dark:text-stone-200 placeholder:text-stone-300 dark:placeholder:text-stone-600
                  focus:outline-none focus:border-stone-400 dark:focus:border-stone-500 motion-safe:transition-colors"
              />
            </div>
            <div className="flex items-center gap-6">
              <button
                type="submit"
                className="text-stone-700 dark:text-stone-300 hover:text-stone-900 dark:hover:text-stone-100 motion-safe:transition-colors"
              >
                Start
              </button>
              {habitName.trim() === '' && (
                <button
                  type="button"
                  onClick={handleSkip}
                  className="text-stone-400 dark:text-stone-500 hover:text-stone-600 dark:hover:text-stone-400 text-sm motion-safe:transition-colors"
                >
                  Skip
                </button>
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
