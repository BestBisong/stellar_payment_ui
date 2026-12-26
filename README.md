# Stellar Payment UI

[![CI](https://github.com/Mike008-Div/stellar_payment_ui/actions/workflows/ci.yml/badge.svg)](https://github.com/Mike008-Div/stellar_payment_ui/actions/workflows/ci.yml)
[![Docs](https://github.com/Mike008-Div/stellar_payment_ui/actions/workflows/docs.yml/badge.svg)](https://github.com/Mike008-Div/stellar_payment_ui/actions/workflows/docs.yml)
[![Security](https://github.com/Mike008-Div/stellar_payment_ui/actions/workflows/security.yml/badge.svg)](https://github.com/Mike008-Div/stellar_payment_ui/actions/workflows/security.yml)
[![Malware guard](https://github.com/Mike008-Div/stellar_payment_ui/actions/workflows/malware-guard.yml/badge.svg)](https://github.com/Mike008-Div/stellar_payment_ui/actions/workflows/malware-guard.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

**Drop-in React payment components, wallet hooks, and an optional Soroban escrow contract for Stellar web apps that complement `@stellar/stellar-sdk`, Horizon, Soroban RPC, and browser wallets without replacing official SDKs or wallet apps.**

Simple wallet-to-wallet XLM and trustline asset transfers use `<SendPayment />` against Horizon directly; conditional settlement workflows use the optional `EscrowContract` under `contracts/escrow/` and `useEscrowContract()`. Built for browser React (`react >= 18`), not React Native.

---

## Architecture

```text
  React App / demo/
     ├── Components (Balance, ReceiveQR, SendPayment, TransactionHistory, ErrorBoundary)
     ├── ThemeProvider + src/styles.css (--stellar-* CSS variables)
     └── Wallet Hooks (useWallet -> useFreighter | useAlbedo | useXBull)
            │                                     │
            ▼ (classic payments & reads)          ▼ (Soroban contract calls)
     src/lib/horizon.js                    src/lib/soroban.js + useEscrowContract.js
            │                                     │
            ▼                                     ▼
     Stellar Horizon                       Soroban RPC ──▶ EscrowContract (contracts/escrow)
```

See [docs/architecture.md](docs/architecture.md) for full details and module boundaries.

---

## Quickstart (5 minutes)

### Prerequisites

- **Node.js 18+** (tested on Node 20 and 22)
- **Rust + Cargo** with `wasm32-unknown-unknown` (optional, for testing/building `contracts/escrow`; on Windows, install Visual Studio Build Tools with *Desktop development with C++* for `link.exe`)
- **Stellar CLI** (optional, for deploying `contracts/escrow` to Testnet)

Or open the repository in the pre-configured [Dev Container](.devcontainer/devcontainer.json).

### 1. One-command setup & verification

```bash
git clone https://github.com/Mike008-Div/stellar_payment_ui.git
cd stellar_payment_ui
npm run setup
```

`npm run setup` installs dependencies for both the library root and `demo/`, checks local tooling, and leaves you ready to run `npm test` and `npm run build`.

### 2. Run the seeded Testnet demo app

```bash
npm run demo:dev
```

Open `http://localhost:5173`. The demo app (`demo/src/App.jsx`) aliases `"stellar-payment-ui"` directly to `src/index.js`, configures Stellar Testnet (`configureNetwork`), includes seeded Testnet sample assets (`XLM`, `USDC`, `EURC`) and the Testnet native XLM SAC contract ID (`CDLZ...GCYSC`), lets you switch between Freighter, Albedo, and xBull, and includes tabs for **Payments & Account** and **Soroban Escrow**.

### 3. Use in a React app

```bash
npm install stellar-payment-ui @stellar/stellar-sdk @stellar/freighter-api qrcode.react
```

```jsx
import {
  Balance,
  ReceiveQR,
  SendPayment,
  TransactionHistory,
  ErrorBoundary,
  ThemeProvider,
  useWallet,
  configureNetwork,
} from "stellar-payment-ui";
import "stellar-payment-ui/style.css";
```

---

## Modules

| Module | Label | Owned paths | Docs |
|---|---|---|---|
| **1 — Payment UI Components** | `module:components` | `src/components/{Balance,ReceiveQR,SendPayment,TransactionHistory,ErrorBoundary}.jsx`, `src/components/__tests__/**` | [docs/modules/components.md](docs/modules/components.md) |
| **2 — Wallet Adapters** | `module:wallets` | `src/hooks/{useWallet,useFreighter,useAlbedo,useXBull}.js` | [docs/modules/wallets.md](docs/modules/wallets.md) |
| **3 — Horizon, RPC & Types** | `module:network-rpc` | `src/lib/{horizon,soroban}.js`, `src/hooks/useStellarAccount.js`, `src/index.js`, `src/index.d.ts` | [docs/modules/network-rpc.md](docs/modules/network-rpc.md) |
| **4 — Soroban Escrow** | `module:escrow` | `contracts/escrow/**`, `src/hooks/useEscrowContract.js` | [docs/modules/escrow.md](docs/modules/escrow.md) |
| **5 — Theming, Demo & DX** | `module:theming-dx` | `src/components/ThemeProvider.jsx`, `src/styles.css`, `demo/**`, `docs/**`, `scripts/**`, `.github/**` | [docs/modules/theming-dx.md](docs/modules/theming-dx.md) |

---

## Public Exports (`src/index.js`)

- **Components**: `Balance`, `ReceiveQR`, `SendPayment`, `TransactionHistory`, `ErrorBoundary`, `ThemeProvider`
- **Hooks**: `useTheme`, `useStellarAccount`, `useFreighter`, `useAlbedo`, `useXBull`, `useWallet`, `useEscrowContract`
- **Network configuration**: `configureNetwork`, `configureSorobanRpc`

---

## Configuration

| Option / API | Default | Description |
|---|---|---|
| `configureNetwork({ horizonUrl, passphrase })` | `https://horizon-testnet.stellar.org`, `Networks.TESTNET` | Configures the shared Horizon server and network passphrase (`src/lib/horizon.js`) |
| `configureSorobanRpc(url)` | `https://soroban-testnet.stellar.org` | Configures the Soroban RPC endpoint (`src/lib/soroban.js`) |
| `useWallet(initialWallet)` | `"freighter"` | Selects initial adapter (`"freighter"`, `"albedo"`, or `"xbull"`) |
| `useStellarAccount(publicKey, { pollMs })` | `pollMs = 0` | Polling interval in ms (`0` disables polling) |
| `<TransactionHistory publicKey limit />` | `limit = 10` | Page size for Horizon payments cursor pagination |
| `<ThemeProvider theme customTheme />` | `theme = "dark"`, `customTheme = {}` | Built-in `"dark"` / `"light"` theme + `--stellar-*` CSS variable overrides |
| `demo/.env.example` | Testnet defaults | Optional Vite env template (`VITE_HORIZON_URL`, `VITE_SOROBAN_RPC_URL`, `VITE_ESCROW_CONTRACT_ID`) |

See [docs/configuration.md](docs/configuration.md) for full prop and contract configuration tables.

---

## Testing & Verification

```bash
npm test              # Vitest + jsdom component tests
npm run build         # Vite ESM/CJS library bundle + dist/style.css
npm run demo:build    # Build the demo app (demo/)
npm run lint          # JS/JSX/JSON syntax and hygiene checks
npm run docs:check    # Verify internal Markdown links across README.md and docs/
npm run contract:format
npm run contract:test
npm run contract:build
```

---

## Documentation & Community

- [Documentation Index](docs/README.md) — [Install](docs/install.md) · [Configuration](docs/configuration.md) · [Architecture](docs/architecture.md) · [Troubleshooting](docs/troubleshooting.md)
- [Escrow Contract Guide](contracts/escrow/README.md)
- [ISSUES.md](ISSUES.md) — Scoped backlog mapped 1:1 to GitHub issues and module labels
- [CONTRIBUTING.md](CONTRIBUTING.md) — Claiming issues, PR rules, and testing requirements
- [SECURITY.md](SECURITY.md) — Vulnerability reporting and contributor supply-chain rules
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) · [CHANGELOG.md](CHANGELOG.md) · [LICENSE](LICENSE) (MIT)
