'use client';

import { useSixtySix } from '@/hooks/useSixtySix';
import { Onboarding } from './Onboarding';
import { Journey } from './Journey';
import { Completion } from './Completion';

export function SixtySix() {
  const {
    state,
    isLoaded,
    startJourney,
    updateHabitName,
    markDay,
    isDayMarked,
    getCurrentDay,
    isJourneyComplete,
    isTodayMarked,
  } = useSixtySix();

  // Don't render anything until localStorage is loaded
  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-2 h-2 rounded-full bg-stone-300 dark:bg-stone-600 motion-safe:animate-pulse" />
      </div>
    );
  }

  // First visit - show onboarding
  if (!state.hasStarted) {
    return <Onboarding onStart={startJourney} />;
  }

  // Journey complete - show completion message
  if (isJourneyComplete()) {
    return (
      <Completion
        habitName={state.habitName}
        markedDaysCount={state.markedDays.length}
      />
    );
  }

  // Active journey - show grid
  return (
    <Journey
      habitName={state.habitName}
      currentDay={getCurrentDay()}
      isDayMarked={isDayMarked}
      onMarkDay={markDay}
      onUpdateHabitName={updateHabitName}
      isTodayMarked={isTodayMarked()}
    />
  );
}
