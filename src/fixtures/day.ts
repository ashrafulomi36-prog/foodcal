import type { DaySummary } from '../features/home/types';
/** DEVELOPMENT FIXTURE. Invented values, never shipped as real data. */
export const dayFixture: DaySummary = {
  targetKcal: 2100, consumedKcal: 1280, remainingKcal: 820,
  macros: [{ label: 'Protein', grams: 62, targetGrams: 120 }, { label: 'Carbs', grams: 150, targetGrams: 240 }, { label: 'Fat', grams: 41, targetGrams: 70 }],
  meals: [{ id: '1', slot: 'Breakfast', name: 'Paratha and egg', kcal: 460 }, { id: '2', slot: 'Lunch', name: 'Rice, dal and rui fish', kcal: 820 }],
  waterMl: 1250, waterTargetMl: 2500, weightKg: 71.4,
};
