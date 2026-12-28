# React Native client

The Expo SDK 54 app uses React Navigation, AsyncStorage and the same Express API as the React web app. The [screenshots](../README.md#application-preview) show Expo Web at a mobile viewport.

## Run Expo Web

Start the [local stack](../README.md#getting-started) first. From the repository root, use Node.js and npm in a second terminal.

```sh
cd mobile
npm ci --no-audit
npx expo start --web --localhost
```

Open the local URL printed by Expo and sign in with a sample account. Customers have restaurant, order and profile tabs. Accounts signed in as owners also have a **Manage** tab.

## API configuration

The app reads `EXPO_PUBLIC_API_URL` from `mobile/.env` when set. A [sample configuration](.env.example) is included. Otherwise it uses the browser hostname on web or the Metro host on native, with port `5050`. In a native build without a Metro host it falls back to loopback.

If you changed the host API port, copy `.env.example` to `.env` in this directory and set the full base URL without `/api`. Restart Metro after a change. [Expo public variables](https://docs.expo.dev/guides/environment-variables/) are bundled into the client.

- **iOS Simulator** on the same Mac can use `http://127.0.0.1:5050`.
- [Android Emulator](https://developer.android.com/studio/run/emulator-networking-address) uses `http://10.0.2.2:5050` for the host computer.
- **Physical devices** cannot reach the default loopback-only Compose setup over Wi-Fi. Use Expo Web or a local simulator for the demo.

## Bundle check

```sh
npx expo export --platform all
```

This exports JavaScript bundles for Android, iOS and web. Running a native app also requires a compatible simulator or device.

[Client architecture](../docs/clients.md) · [REST API](../docs/api.md)
