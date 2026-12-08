import { router } from 'expo-router';
import { useWindowDimensions, View } from 'react-native';
import { PlateRing } from '../../src/components/PlateRing';
import { Bar, Button, Card, Screen, State, T } from '../../src/components/ui';
import { usingFixtures, useToday } from '../../src/features/home/useToday';

export default function Home() {
  const { width } = useWindowDimensions();
  const wide = width >= 700;
  const { data, isPending, error, refetch } = useToday();
  const column = { flex: wide ? 1 : undefined, gap: 16 };

  return (
    <Screen>
      <T kind="title" accessibilityRole="header">Today</T>
      {usingFixtures && <T kind="caption">Sample data for development</T>}
      {isPending ? <State loading title="Loading your day" />
      : error ? <State title="Couldn't load today" message={error.message} action="Try again" onAction={() => refetch()} />
      : !data ? <State title="No meals yet" message="Scan your first meal to start today." action="Scan a meal" onAction={() => router.push('/scan')} />
      : (
        <View style={{ flexDirection: wide ? 'row' : 'column', gap: 16 }}>
          <View style={column}>
            <View style={{ alignItems: 'center' }}>
              <PlateRing consumed={data.consumedKcal} target={data.targetKcal} remaining={data.remainingKcal} size={Math.min(280, width - 64)} />
            </View>
            <Button label="Scan a meal" onPress={() => router.push('/scan')} />
            <Card>
              {data.macros.map((m) => (
                <View key={m.label} style={{ gap: 4 }}>
                  <T>{m.label}  {m.grams} / {m.targetGrams} g</T>
                  <Bar label={m.label} value={m.grams} max={m.targetGrams} />
                </View>
              ))}
            </Card>
          </View>
          <View style={column}>
            <Card>
              <T kind="heading">Meals</T>
              {data.meals.length === 0 && <T kind="caption">Nothing logged yet.</T>}
              {data.meals.map((m) => (
                <View key={m.id}><T>{m.name}</T><T kind="caption">{m.slot}, about {m.kcal} kcal</T></View>
              ))}
            </Card>
            <Card>
              <T kind="heading">Water</T>
              <T>{data.waterMl} of {data.waterTargetMl} ml</T>
              <Bar label="Water" value={data.waterMl} max={data.waterTargetMl} />
            </Card>
            <Card>
              <T kind="heading">Weight</T>
              <T>{data.weightKg === null ? 'No weight logged' : `${data.weightKg} kg`}</T>
            </Card>
          </View>
        </View>
      )}
    </Screen>
  );
}
