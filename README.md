# KHABAR AI frontend: module 1

## Setup
    npx create-expo-app@latest khabar --template blank-typescript
    cd khabar
    npx expo install expo-router expo-camera expo-image-picker expo-linking expo-constants react-native-safe-area-context react-native-screens @expo/vector-icons @tanstack/react-query
Copy app/ and src/ into it and delete App.tsx and index.ts.
In package.json set "main": "expo-router/entry". In app.json add "scheme": "khabar" and the plugins "expo-router", "expo-camera", "expo-image-picker".

    EXPO_PUBLIC_USE_FIXTURES=1 npx expo start

## Needed from other workstreams
- Shared architecture and API contracts (today summary, image upload, recognition, diary, auth, entitlements).
- src/features/home/types.ts is provisional until then. No endpoints are assumed.
- In app.json, allow rotation with "orientation": "default".
