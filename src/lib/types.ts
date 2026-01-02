export interface SixtySixState {
  startDate: string; // ISO date string of when the journey began
  markedDays: string[]; // Array of ISO date strings for marked days
  habitName: string | null; // Optional habit name
  hasStarted: boolean; // Whether the user has started their journey
}

export const TOTAL_DAYS = 66;

export function getDefaultState(): SixtySixState {
  return {
    startDate: '',
    markedDays: [],
    habitName: null,
    hasStarted: false,
  };
}
