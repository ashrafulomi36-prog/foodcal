import { useQuery } from '@tanstack/react-query';
import { dayFixture } from '../../fixtures/day';
import type { DaySummary } from './types';

export const usingFixtures = __DEV__ && process.env.EXPO_PUBLIC_USE_FIXTURES === '1';

async function getToday(): Promise<DaySummary | null> {
  if (usingFixtures) return dayFixture;
  throw new Error('The nutrition service is not connected yet.');
}
export const useToday = () => useQuery({ queryKey: ['today'], queryFn: getToday, retry: 1 });
