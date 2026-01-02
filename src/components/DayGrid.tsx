'use client';

import { TOTAL_DAYS } from '@/lib/types';
import { DayCell } from './DayCell';

interface DayGridProps {
  currentDay: number;
  isDayMarked: (day: number) => boolean;
  onMarkDay: (day: number) => void;
}

export function DayGrid({ currentDay, isDayMarked, onMarkDay }: DayGridProps) {
  const days = Array.from({ length: TOTAL_DAYS }, (_, i) => i + 1);

  return (
    <div
      className="grid grid-cols-11 gap-1.5 sm:gap-2 w-full max-w-md mx-auto"
      role="grid"
      aria-label="66-day commitment grid"
    >
      {days.map(day => {
        const isMarked = isDayMarked(day);
        const isToday = day === currentDay;
        const isPast = day < currentDay;
        const canMark = isToday && !isMarked && currentDay >= 1 && currentDay <= TOTAL_DAYS;

        return (
          <DayCell
            key={day}
            dayNumber={day}
            isMarked={isMarked}
            isToday={isToday}
            isPast={isPast}
            canMark={canMark}
            onMark={() => onMarkDay(day)}
          />
        );
      })}
    </div>
  );
}
