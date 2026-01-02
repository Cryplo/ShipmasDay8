'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { SixtySixState, getDefaultState } from '@/lib/types';
import { loadState, saveState } from '@/lib/storage';
import { getTodayISO, getDateForDay, getDayNumber, isComplete } from '@/lib/dates';

// Hook to handle hydration from localStorage
function useLocalStorage(): { state: SixtySixState; isLoaded: boolean } {
  const [state, setState] = useState<SixtySixState>(getDefaultState);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setState(loadState());
    setIsLoaded(true);
  }, []);

  return { state, isLoaded };
}

export function useSixtySix() {
  const { state: hydratedState, isLoaded } = useLocalStorage();
  const [state, setState] = useState<SixtySixState>(getDefaultState);
  const hasHydrated = useRef(false);

  // Sync state from localStorage after hydration
  useEffect(() => {
    if (isLoaded && !hasHydrated.current) {
      hasHydrated.current = true;
      setState(hydratedState);
    }
  }, [isLoaded, hydratedState]);

  // Persist state to localStorage after hydration
  useEffect(() => {
    if (hasHydrated.current) {
      saveState(state);
    }
  }, [state]);

  // Start the journey
  const startJourney = useCallback((habitName?: string) => {
    setState({
      startDate: getTodayISO(),
      markedDays: [],
      habitName: habitName || null,
      hasStarted: true,
    });
  }, []);

  // Update habit name
  const updateHabitName = useCallback((name: string | null) => {
    setState(prev => ({
      ...prev,
      habitName: name,
    }));
  }, []);

  // Mark a day as complete
  const markDay = useCallback((dayNumber: number) => {
    if (!state.startDate) return;

    const dateForDay = getDateForDay(state.startDate, dayNumber);
    const today = getTodayISO();
    const currentDayNumber = getDayNumber(state.startDate, today);

    // Only allow marking today
    if (dayNumber !== currentDayNumber) return;

    // Don't mark if already marked
    if (state.markedDays.includes(dateForDay)) return;

    // Don't mark if outside window
    if (dayNumber < 1 || dayNumber > 66) return;

    setState(prev => ({
      ...prev,
      markedDays: [...prev.markedDays, dateForDay],
    }));
  }, [state.startDate, state.markedDays]);

  // Check if a specific day is marked
  const isDayMarked = useCallback((dayNumber: number): boolean => {
    if (!state.startDate) return false;
    const dateForDay = getDateForDay(state.startDate, dayNumber);
    return state.markedDays.includes(dateForDay);
  }, [state.startDate, state.markedDays]);

  // Get current day number
  const getCurrentDay = useCallback((): number => {
    if (!state.startDate) return 0;
    const today = getTodayISO();
    return getDayNumber(state.startDate, today);
  }, [state.startDate]);

  // Check if journey is complete
  const isJourneyComplete = useCallback((): boolean => {
    if (!state.startDate) return false;
    return isComplete(state.startDate);
  }, [state.startDate]);

  // Check if today has been marked
  const isTodayMarked = useCallback((): boolean => {
    const currentDay = getCurrentDay();
    return isDayMarked(currentDay);
  }, [getCurrentDay, isDayMarked]);

  // Reset everything
  const reset = useCallback(() => {
    setState(getDefaultState());
  }, []);

  return {
    state,
    isLoaded,
    startJourney,
    updateHabitName,
    markDay,
    isDayMarked,
    getCurrentDay,
    isJourneyComplete,
    isTodayMarked,
    reset,
  };
}
