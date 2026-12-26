# Installation & Prerequisites

## System Requirements

| Dependency | Version / Target | Used By |
|---|---|---|
| Node.js | `>= 18` (CI tests Node 20 & 22) | Vite library build, Vitest suite, `demo/` app |
| React & React DOM | `^18.0.0 \|\| ^19.0.0` | Peer dependency for consumers |
| Rust + Cargo (optional) | Stable + `wasm32-unknown-unknown` | `contracts/escrow` (`npm run contract:test`, `npm run contract:build`) |
| Stellar CLI (optional) | `stellar` | Deploying `contracts/escrow` to Testnet |

## Installing in an App

```bash
npm install stellar-payment-ui @stellar/stellar-sdk @stellar/freighter-api qrcode.react
```

Import the stylesheet once at your app root:

```js
import "stellar-payment-ui/style.css";
```

## Contributing / Local Repository Setup

```bash
git clone https://github.com/Mike008-Div/stellar_payment_ui.git
cd stellar_payment_ui
npm run setup
```

`scripts/setup.mjs` installs dependencies in both the root package and `demo/`, and reports whether `cargo` and `stellar` are available.

## Dev Container

Open the repository with [`.devcontainer/devcontainer.json`](../.devcontainer/devcontainer.json) to provision Node 20, Rust (`wasm32-unknown-unknown`), and install workspace dependencies automatically.

## Windows Notes for Rust

To run `npm run contract:test` or `npm run contract:build` on Windows, install **Visual Studio Build Tools** with the **Desktop development with C++** workload so Cargo can find `link.exe` when compiling build-script dependencies.
