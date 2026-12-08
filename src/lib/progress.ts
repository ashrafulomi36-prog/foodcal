/** Display only: how many rim ticks to light. Nutrition values come from the server. */
export function litTicks(consumed: number, target: number, total = 48): number {
  if (!(target > 0) || !(consumed > 0)) return 0;
  return Math.min(total, Math.round((consumed / target) * total));
}
