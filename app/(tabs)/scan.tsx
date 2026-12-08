import { CameraView, useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import { useFocusEffect } from 'expo-router';
import { useCallback, useRef, useState } from 'react';
import { Image, Linking, useWindowDimensions, View } from 'react-native';
import { Button, Screen, State, T } from '../../src/components/ui';

export default function Scan() {
  const [permission, requestPermission] = useCameraPermissions();
  const [uri, setUri] = useState<string | null>(null);
  const [focused, setFocused] = useState(false);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const camera = useRef<CameraView>(null);
  const { height } = useWindowDimensions();
  const frame = { height: Math.max(220, height * 0.55), borderRadius: 24, overflow: 'hidden' as const };

  useFocusEffect(useCallback(() => { setFocused(true); return () => { setFocused(false); setReady(false); }; }, []));

  async function run(task: () => Promise<string | undefined>) {
    setBusy(true); setError('');
    try { const next = await task(); if (next) { setUri(next); setReady(false); } }
    catch { setError("Couldn't get that photo. Try again."); }
    finally { setBusy(false); }
  }
  const capture = () => run(async () => (await camera.current?.takePictureAsync({ quality: 0.7 }))?.uri);
  const pick = () => run(async () => {
    const r = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.7 });
    return r.canceled ? undefined : r.assets[0]?.uri;
  });

  return (
    <Screen>
      <T kind="title" accessibilityRole="header">Scan a meal</T>
      {uri ? (
        <>
          <View style={frame}><Image source={{ uri }} style={{ flex: 1 }} accessibilityLabel="Selected meal photo" /></View>
          <T kind="caption">Food recognition isn't connected yet.</T>
          <Button label="Analyze meal" disabled />
          <Button quiet label="Retake" onPress={() => setUri(null)} />
        </>
      ) : (
        <>
          {!permission ? <State loading title="Checking camera access" />
          : !permission.granted ? <State title="Camera access is off" message="Allow the camera to photograph meals, or choose from your gallery."
              action={permission.canAskAgain ? 'Allow camera' : 'Open settings'}
              onAction={() => (permission.canAskAgain ? requestPermission() : Linking.openSettings())} />
          : <>
              <View style={frame}>{focused && <CameraView ref={camera} style={{ flex: 1 }} onCameraReady={() => setReady(true)} />}</View>
              <Button label="Take photo" onPress={capture} disabled={!ready || busy} />
            </>}
          <Button quiet label="Choose from gallery" onPress={pick} disabled={busy} />
        </>
      )}
      {error ? <T accessibilityLiveRegion="polite">{error}</T> : null}
    </Screen>
  );
}
