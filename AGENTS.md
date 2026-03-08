# AGENTS.md

## Cursor Cloud specific instructions

### Project overview

Lyto is a React Native (Expo SDK 54) mobile organizer app. It is a **native-only** project — there is no web target. The app uses `expo-sqlite` for local storage and `@react-native-ai/apple` for on-device AI, both of which are native-only modules.

### Key commands

| Task | Command |
|---|---|
| Install deps | `yarn install` |
| Lint | `yarn lint` (runs `expo lint` + `tsc`) |
| Type check only | `npx tsc --noEmit` |
| Start Metro bundler | `yarn start` / `expo start` |
| Export iOS bundle | `npx expo export --platform ios` |
| Export Android bundle | `npx expo export --platform android` |
| iOS build | `yarn ios` (`expo run:ios`, requires macOS + Xcode) |
| Android build | `yarn android` (`expo run:android`, requires Android SDK) |

### Cloud VM limitations

- **No iOS simulator**: Requires macOS + Xcode (cloud VMs are Linux).
- **No Android emulator**: Requires `/dev/kvm` hardware virtualization which is unavailable in Firecracker VMs.
- **No web target**: The project uses `expo-sqlite` and other native-only modules that do not support web.
- **Bundle verification**: Use `npx expo export --platform ios` and `npx expo export --platform android` to verify the full JS bundle compiles successfully (Hermes bytecode). This is the best end-to-end verification available without a device/simulator.

### Gotchas

- The project does **not** support web (`expo start --web` will fail with `expo-sqlite` WASM errors). Do not install `react-dom` or `react-native-web`.
- No automated test framework is configured in this project (no jest, vitest, etc.). Verification is limited to lint, type check, and bundle export.
- Expo may log warnings about outdated package versions — these are informational and do not block builds.
- Node 22+ and Yarn 1.x (Classic) are used. The lockfile is `yarn.lock`.
