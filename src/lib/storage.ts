import { SixtySixState, getDefaultState } from './types';

const STORAGE_KEY = 'sixty-six-state';

export function loadState(): SixtySixState {
  if (typeof window === 'undefined') {
    return getDefaultState();
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return {
        ...getDefaultState(),
        ...parsed,
      };
    }
  } catch {
    // If parsing fails, return default state
  }

  return getDefaultState();
}

export function saveState(state: SixtySixState): void {
  if (typeof window === 'undefined') return;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Silent fail if localStorage is unavailable
  }
}

export function clearState(): void {
  if (typeof window === 'undefined') return;

  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Silent fail
  }
}
