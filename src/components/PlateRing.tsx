import { View } from 'react-native';
import { color, serif } from '../theme';
import { litTicks } from '../lib/progress';
import { T } from './ui';

export function PlateRing({ consumed, target, remaining, size }: { consumed: number; target: number; remaining: number; size: number }) {
  const lit = litTicks(consumed, target);
  return (
    <View accessible accessibilityLabel={`${consumed} of ${target} calories eaten, estimated`}
      style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: color.forest, alignItems: 'center', justifyContent: 'center' }}>
      {Array.from({ length: 48 }, (_, i) => (
        <View key={i} style={{ position: 'absolute', width: 3, height: 14, borderRadius: 2,
          backgroundColor: i < lit ? color.saffron : 'rgba(157,176,154,0.35)',
          transform: [{ rotate: `${i * 7.5}deg` }, { translateY: -(size / 2 - 18) }] }} />
      ))}
      <T style={{ fontFamily: serif, fontSize: size * 0.2, color: color.ivory }}>{Math.abs(remaining)}</T>
      <T style={{ color: color.sage }}>{remaining < 0 ? 'kcal over, est.' : 'kcal left, est.'}</T>
    </View>
  );
}
