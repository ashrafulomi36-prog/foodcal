import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { View } from 'react-native';
import { color } from '../../src/theme';

const tabs = [['index', 'Home', 'home-outline'], ['diary', 'Diary', 'book-outline'], ['scan', 'Scan', 'scan'], ['insights', 'Insights', 'stats-chart-outline'], ['profile', 'Profile', 'person-outline']] as const;

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: color.forest, tabBarInactiveTintColor: color.muted, tabBarStyle: { backgroundColor: color.ivory, borderTopColor: color.line } }}>
      {tabs.map(([name, title, icon]) => (
        <Tabs.Screen key={name} name={name} options={{ title, tabBarIcon: ({ color: tint }) => name === 'scan'
          ? <View style={{ width: 52, height: 52, marginTop: -20, borderRadius: 26, backgroundColor: color.forest, alignItems: 'center', justifyContent: 'center' }}><Ionicons name={icon} size={26} color={color.ivory} /></View>
          : <Ionicons name={icon} size={22} color={tint as string} /> }} />
      ))}
    </Tabs>
  );
}
