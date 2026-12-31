# ADR001: Expo with React Native and expo-router

**Status:** Accepted (recorded after the first implementation)

## Context
The app must run as an Android .apk and also in the browser (the first assignment was a PWA). The code starter of the course is an Expo project with expo-router. One developer builds the app.

## Decision
Use Expo (SDK 52) with React Native and TypeScript, and expo-router for file based routing. The same code serves the phone and the web through react-native-web. Cloud builds with EAS Build produce the .apk.

## Alternatives (not chosen)
- A separate native Android project: needs a second code base and more time.
- A plain web app only: does not give the native features and the .apk the assignment asks for.

## Consequences
- One code base for phone and web.
- Expo Go from the store only supports the latest SDK, so testing happens through the web version and the built .apk.
- Platform differences are handled with `.native.ts` files (ADR005).
