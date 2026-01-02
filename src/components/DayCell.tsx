'use client';

import { useCallback } from 'react';

interface DayCellProps {
  dayNumber: number;
  isMarked: boolean;
  isToday: boolean;
  isPast: boolean;
  canMark: boolean;
  onMark: () => void;
}

export function DayCell({
  dayNumber,
  isMarked,
  isToday,
  isPast,
  canMark,
  onMark,
}: DayCellProps) {
  const handleClick = useCallback(() => {
    if (canMark) {
      onMark();
    }
  }, [canMark, onMark]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if ((e.key === 'Enter' || e.key === ' ') && canMark) {
      e.preventDefault();
      onMark();
    }
  }, [canMark, onMark]);

  // Determine visual states
  const getStateClasses = () => {
    if (isMarked) {
      return 'bg-stone-800 dark:bg-stone-200';
    }
    if (isToday && !isMarked) {
      return 'bg-stone-200 dark:bg-stone-700 ring-1 ring-stone-400 dark:ring-stone-500';
    }
    if (isPast) {
      return 'bg-stone-100 dark:bg-stone-800/50';
    }
    // Future days
    return 'bg-stone-50 dark:bg-stone-900';
  };

  const getInteractionClasses = () => {
    if (canMark) {
      return 'cursor-pointer hover:bg-stone-300 dark:hover:bg-stone-600 focus:outline-none focus:ring-2 focus:ring-stone-500 focus:ring-offset-2 dark:focus:ring-offset-stone-950 motion-safe:transition-colors motion-safe:duration-150';
    }
    return 'cursor-default';
  };

  const label = `Day ${dayNumber}${isMarked ? ', marked' : ''}${isToday ? ', today' : ''}${canMark ? ', click to mark' : ''}`;

  return (
    <button
      type="button"
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      disabled={!canMark}
      aria-label={label}
      aria-pressed={isMarked}
      className={`
        aspect-square w-full rounded-sm
        ${getStateClasses()}
        ${getInteractionClasses()}
      `}
    />
  );
}
