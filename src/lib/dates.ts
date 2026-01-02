import { TOTAL_DAYS } from './types';

// Get today's date as ISO string (YYYY-MM-DD)
export function getTodayISO(): string {
  const now = new Date();
  return formatDateISO(now);
}

// Format a date as ISO string (YYYY-MM-DD)
export function formatDateISO(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// Parse an ISO date string to a Date object
export function parseISO(dateString: string): Date {
  const [year, month, day] = dateString.split('-').map(Number);
  return new Date(year, month - 1, day);
}

// Get the day number (1-66) for a given date relative to start date
export function getDayNumber(startDate: string, targetDate: string): number {
  const start = parseISO(startDate);
  const target = parseISO(targetDate);
  const diffTime = target.getTime() - start.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  return diffDays + 1; // Day 1 is the start date
}

// Get the date for a specific day number
export function getDateForDay(startDate: string, dayNumber: number): string {
  const start = parseISO(startDate);
  const targetDate = new Date(start);
  targetDate.setDate(start.getDate() + dayNumber - 1);
  return formatDateISO(targetDate);
}

// Check if today is within the 66-day window
export function isWithinWindow(startDate: string): boolean {
  const today = getTodayISO();
  const dayNumber = getDayNumber(startDate, today);
  return dayNumber >= 1 && dayNumber <= TOTAL_DAYS;
}

// Check if the 66 days are complete
export function isComplete(startDate: string): boolean {
  const today = getTodayISO();
  const dayNumber = getDayNumber(startDate, today);
  return dayNumber > TOTAL_DAYS;
}

// Get the current day number (clamped to 1-66)
export function getCurrentDayNumber(startDate: string): number {
  const today = getTodayISO();
  const dayNumber = getDayNumber(startDate, today);
  return Math.max(1, Math.min(TOTAL_DAYS, dayNumber));
}

// Check if a specific day can be marked (only today can be marked)
export function canMarkDay(startDate: string, dayNumber: number): boolean {
  const today = getTodayISO();
  const currentDay = getDayNumber(startDate, today);
  return dayNumber === currentDay && dayNumber >= 1 && dayNumber <= TOTAL_DAYS;
}

// Check if a date has already been marked
export function isDayMarked(markedDays: string[], startDate: string, dayNumber: number): boolean {
  const dateForDay = getDateForDay(startDate, dayNumber);
  return markedDays.includes(dateForDay);
}
