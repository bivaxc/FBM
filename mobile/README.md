# FBM Robot Android Companion

This is the Android companion app prototype for the FBM Robot MT5 Expert Advisor.

## Current scope

- Mobile-first dashboard and navigation.
- Initial watchlist: EURUSD, GBPUSD, XAUUSD, USOIL, UKOIL.
- Local watchlist, risk preference, session preference, and notification toggle.
- Signal-only / automated mode selector is display-only.
- Clearly labelled preview data and offline MT5 connection state.

## Important

This app is not yet connected to an MT5 terminal, the FBM Expert Advisor,
or a backend service. It does not receive live prices or signals and cannot
place, modify, or close trades. The EA-to-app bridge, authenticated API,
push notifications, and real execution controls must be implemented and
security-tested separately. Do not use the preview as a live trading tool.

## Build locally

```bash
npm install
npm run build
npx cap add android
npx cap sync android
cd android
./gradlew assembleDebug
```

The debug APK is generated at
`android/app/build/outputs/apk/debug/app-debug.apk`.
