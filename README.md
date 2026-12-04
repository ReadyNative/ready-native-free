# ReadyNative Free: an Expo boilerplate for React Native

A free Expo SDK 58 starter for iOS and Android with the stack already chosen: **Expo Router**, **Uniwind** (Tailwind CSS 4), **TanStack Query** and **Zustand**. TypeScript, dark mode, nothing else.
MIT licensed - this is v1.8.0 of `ready-native-free`, the free tier of [readynative.app](https://readynative.app).

```bash
bunx create-expo-app@latest my-app --template https://github.com/ReadyNative/ready-native-free
cd my-app && bun run start   # press i / a, or scan the QR code with Expo Go
```

`create-expo-app` copies this repo, names the app and installs it. Prefer plain git?

```bash
git clone https://github.com/ReadyNative/ready-native-free my-app && cd my-app
bun install                  # npm / pnpm / yarn work too (delete bun.lock first)
bun run start
```

Everything here runs in Expo Go; no dev build, no accounts, no keys. `start` is
`expo start --go`: the tree carries `expo-dev-client` (for when you add native code), so a bare
`expo start` would wait for a development build instead. Need one later? `bun run ios` /
`bun run android` builds it; then `bun run start:dev`. Node 22.18+ required.

## What is inside

| Piece      | What you get                                                                            |
| ---------- | --------------------------------------------------------------------------------------- |
| Navigation | Expo Router: tabs, a settings screen, typed routes, an error boundary                   |
| UI         | Uniwind (Tailwind CSS 4), `src/components/ui` (Screen, Text, Button, Card, List, …)    |
| Data       | TanStack Query with a typed fetch client (`src/lib/api/client.ts`, `src/lib/query.tsx`) |
| State      | Zustand stores persisted through `src/lib/storage.ts` (expo-sqlite/kv-store)            |
| Theme      | Design tokens in `src/theme/tokens.ts`, light / dark / system in the settings screen    |

## Where things are

| Path                | What it is                                                              |
| ------------------- | ----------------------------------------------------------------------- |
| `src/app`           | Routes - every file is a screen, `_layout.tsx` files are navigators     |
| `src/screens`       | Screen bodies; routes stay thin and render one of these                 |
| `src/components/ui` | The UI primitives, styled with Uniwind and yours to customize                  |
| `src/lib`           | env, storage, the query client, small helpers                           |
| `src/stores`        | Zustand stores                                                          |
| `src/theme`         | Tokens, colour scheme, navigation theme                                 |

## Need sign-in, payments or push?

This tier is one fixed stack. [ReadyNative Starter and Pro](https://readynative.app/?utm_source=github&utm_medium=readme&utm_campaign=free)
add a `setup` command that keeps only the modules you pick: Supabase, Clerk or Better Auth;
RevenueCat or Adapty with a paywall; Expo push; PostHog and Sentry; iOS widgets; six languages;
and a `doctor --store` check before you submit to the App Store and Google Play.

Docs: https://readynative.app/docs/
