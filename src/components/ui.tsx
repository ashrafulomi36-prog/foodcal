import { ReactNode } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextProps, View, ViewProps } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { color, serif, space } from '../theme';

export function T({ kind = 'body', style, ...p }: TextProps & { kind?: 'title' | 'heading' | 'body' | 'caption' }) {
  return <Text {...p} style={[s[kind], style]} />;
}
export function Screen({ children }: { children: ReactNode }) {
  return (
    <SafeAreaView style={s.screen} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={s.content}>{children}</ScrollView>
    </SafeAreaView>
  );
}
export function Card({ style, ...p }: ViewProps) { return <View {...p} style={[s.card, style]} />; }
export function Button({ label, onPress, quiet, disabled }: { label: string; onPress?: () => void; quiet?: boolean; disabled?: boolean }) {
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ disabled }} disabled={disabled} onPress={onPress}
      style={({ pressed }) => [s.button, quiet && s.quiet, { opacity: disabled ? 0.45 : pressed ? 0.8 : 1 }]}>
      <Text style={[s.buttonText, quiet && { color: color.forest }]}>{label}</Text>
    </Pressable>
  );
}
export function Bar({ value, max, label }: { value: number; max: number; label: string }) {
  const pct = max > 0 ? Math.min(100, (value / max) * 100) : 0;
  return (
    <View accessible accessibilityLabel={`${label}: ${value} of ${max}`} style={s.track}>
      <View style={[s.fill, { width: `${pct}%` }]} />
    </View>
  );
}
export function State({ title, message, action, onAction, loading }: { title: string; message?: string; action?: string; onAction?: () => void; loading?: boolean }) {
  return (
    <Card style={{ alignItems: 'center', gap: space.m }}>
      {loading && <ActivityIndicator color={color.forest} />}
      <T kind="heading">{title}</T>
      {message ? <T kind="caption" style={{ textAlign: 'center' }}>{message}</T> : null}
      {action ? <Button label={action} onPress={onAction} /> : null}
    </Card>
  );
}
const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: color.ivory },
  content: { padding: space.m, gap: space.m, width: '100%', maxWidth: 960, alignSelf: 'center' },
  title: { fontFamily: serif, fontSize: 30, color: color.charcoal },
  heading: { fontFamily: serif, fontSize: 20, color: color.charcoal },
  body: { fontSize: 16, color: color.charcoal },
  caption: { fontSize: 13, color: color.muted },
  card: { backgroundColor: color.cream, borderRadius: 20, borderWidth: 1, borderColor: color.line, padding: space.m, gap: space.s },
  button: { minHeight: 48, borderRadius: 24, paddingHorizontal: space.l, backgroundColor: color.forest, alignItems: 'center', justifyContent: 'center' },
  quiet: { backgroundColor: 'transparent', borderWidth: 1, borderColor: color.forest },
  buttonText: { color: color.ivory, fontSize: 16, fontWeight: '600' },
  track: { height: 8, borderRadius: 4, backgroundColor: color.line, overflow: 'hidden' },
  fill: { height: 8, backgroundColor: color.forest },
});
