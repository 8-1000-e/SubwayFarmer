# SubwayFarmer — Solana Seeker dApp

## Project Goal

Mobile app targeting the **Solana Seeker** (Solana Mobile's phone) and the **Solana dApp Store**.

## Stack

- **React Native + Expo** (custom dev build, NOT Expo Go — Expo Go doesn't support Solana Mobile native modules)
- **TypeScript**
- **@solana/web3.js** — Solana SDK
- **@solana-mobile/mobile-wallet-adapter-protocol-web3js** — Mobile Wallet Adapter (MWA) for on-device wallet connections
- **@solana-mobile/mobile-wallet-adapter-protocol** — low-level MWA protocol

## Solana Mobile Stack (SMS)

The SMS provides:
- **Mobile Wallet Adapter (MWA):** connects dApps to wallets installed on the device (Phantom, Solflare, etc.)
- **Seed Vault:** hardware-level secure key storage on Seeker
- **Solana Pay:** mobile payment integration
- **dApp Store:** fee-free app distribution (no 30% cut)

## Scaffolding

Use the official template: `npx create-solana-dapp` or the Solana Mobile Expo dApp template.

Required polyfills: `react-native-get-random-values`, `buffer`.

## Publishing to the dApp Store

1. Build a **signed release APK** (NOT a debug build)
2. The APK must be signed with a **new signing key** — reusing a Google Play signing key is rejected
3. Publishing creates on-chain NFTs (publisher, app, release) that describe the listing
4. Submit via the **Publisher Portal** at publish.solanamobile.com or via the `dapp-store` CLI
5. Solana Mobile team reviews the submission
6. Assets needed: icon 512x512px, banner 1200x600px

## SKR Token

SKR is the Seeker ecosystem utility/governance token (launched Jan 21, 2026). Developers earn SKR grants based on app adoption and performance.

## Key Docs

- Solana Mobile docs: https://docs.solanamobile.com/
- Expo setup: https://docs.solanamobile.com/react-native/expo
- dApp Store publishing: https://docs.solanamobile.com/dapp-publishing/overview
- PWA publishing (alternative): https://docs.solanamobile.com/dapp-publishing/publishing-a-pwa
- Building release APK with Expo: https://docs.solanamobile.com/dapp-publishing/building-expo-apk

## Dev Notes

- Always use a **custom Expo dev build** (`npx expo run:android`) — Expo Go won't work with Solana Mobile SDKs
- Test MWA flows on a physical device or Seeker — emulator support is limited
- The dApp Store also supports **PWA** publishing if a lighter approach is needed
