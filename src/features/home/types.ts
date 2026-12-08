/** PROVISIONAL view model. Map the shared API contract onto this once published. */
export interface Macro { label: 'Protein' | 'Carbs' | 'Fat'; grams: number; targetGrams: number }
export interface Meal { id: string; slot: string; name: string; kcal: number }
export interface DaySummary {
  targetKcal: number; consumedKcal: number; remainingKcal: number;
  macros: Macro[]; meals: Meal[];
  waterMl: number; waterTargetMl: number; weightKg: number | null;
}
