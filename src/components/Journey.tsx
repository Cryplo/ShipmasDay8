'use client';

import { useState, useCallback } from 'react';
import { TOTAL_DAYS } from '@/lib/types';
import { DayGrid } from './DayGrid';

interface JourneyProps {
  habitName: string | null;
  currentDay: number;
  isDayMarked: (day: number) => boolean;
  onMarkDay: (day: number) => void;
  onUpdateHabitName: (name: string | null) => void;
  isTodayMarked: boolean;
}

export function Journey({
  habitName,
  currentDay,
  isDayMarked,
  onMarkDay,
  onUpdateHabitName,
  isTodayMarked,
}: JourneyProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(habitName || '');

  const handleEditSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    onUpdateHabitName(editValue.trim() || null);
    setIsEditing(false);
  }, [editValue, onUpdateHabitName]);

  const handleEditCancel = useCallback(() => {
    setEditValue(habitName || '');
    setIsEditing(false);
  }, [habitName]);

  const canMarkToday = currentDay >= 1 && currentDay <= TOTAL_DAYS && !isTodayMarked;
  const clampedDay = Math.max(1, Math.min(TOTAL_DAYS, currentDay));

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12">
      <div className="w-full max-w-md space-y-10">
        {/* Header */}
        <div className="space-y-2">
          {isEditing ? (
            <form onSubmit={handleEditSubmit} className="flex items-center gap-2">
              <input
                type="text"
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                placeholder="Your commitment"
                autoFocus
                className="flex-1 px-0 py-1 bg-transparent border-0 border-b border-stone-200 dark:border-stone-700
                  text-stone-800 dark:text-stone-200 placeholder:text-stone-300 dark:placeholder:text-stone-600
                  focus:outline-none focus:border-stone-400 dark:focus:border-stone-500 motion-safe:transition-colors"
              />
              <button
                type="submit"
                className="text-sm text-stone-500 hover:text-stone-700 dark:hover:text-stone-300 motion-safe:transition-colors"
              >
                Save
              </button>
              <button
                type="button"
                onClick={handleEditCancel}
                className="text-sm text-stone-400 hover:text-stone-600 dark:hover:text-stone-400 motion-safe:transition-colors"
              >
                Cancel
              </button>
            </form>
          ) : (
            <div className="flex items-baseline gap-3">
              {habitName ? (
                <h1 className="text-xl text-stone-700 dark:text-stone-300">
                  {habitName}
                </h1>
              ) : (
                <h1 className="text-xl text-stone-400 dark:text-stone-500">
                  Your commitment
                </h1>
              )}
              <button
                onClick={() => setIsEditing(true)}
                className="text-xs text-stone-400 hover:text-stone-600 dark:hover:text-stone-500 dark:hover:text-stone-400 motion-safe:transition-colors"
                aria-label="Edit commitment name"
              >
                edit
              </button>
            </div>
          )}
          <p className="text-sm text-stone-400 dark:text-stone-500">
            Day {clampedDay} of {TOTAL_DAYS}
          </p>
        </div>

        {/* Grid */}
        <DayGrid
          currentDay={currentDay}
          isDayMarked={isDayMarked}
          onMarkDay={onMarkDay}
        />

        {/* Status */}
        <div className="text-center text-sm text-stone-400 dark:text-stone-500">
          {canMarkToday ? (
            <p>Click today&apos;s square to mark it.</p>
          ) : isTodayMarked ? (
            <p>You showed up today.</p>
          ) : currentDay > TOTAL_DAYS ? (
            <p>This window has ended.</p>
          ) : (
            <p>Come back tomorrow.</p>
          )}
        </div>
      </div>
    </div>
  );
}
