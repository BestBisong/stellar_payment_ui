# Contributing to Stellar Payment UI

Thank you for contributing to Stellar Payment UI. The codebase is split into five modules so contributors can work in parallel without stepping on each other.

## Module Ownership Map

| Module | Label | Owned Paths | Depends On |
|---|---|---|---|
| **1 — Payment UI Components** | `module:components` | `src/components/{Balance,ReceiveQR,SendPayment,TransactionHistory,ErrorBoundary}.jsx`, `src/components/__tests__/**` | React, Module 3 (`horizon.js`, `useStellarAccount`) |
| **2 — Wallet Adapters** | `module:wallets` | `src/hooks/{useWallet,useFreighter,useAlbedo,useXBull}.js` | `@stellar/freighter-api`, browser wallet globals |
| **3 — Horizon, RPC & Types** | `module:network-rpc` | `src/lib/{horizon,soroban}.js`, `src/hooks/useStellarAccount.js`, `src/index.js`, `src/index.d.ts` | `@stellar/stellar-sdk` |
| **4 — Soroban Escrow** | `module:escrow` | `contracts/escrow/**`, `src/hooks/useEscrowContract.js` | `soroban-sdk`, Module 3 (`soroban.js`) |
| **5 — Theming, Demo & DX** | `module:theming-dx` | `src/components/ThemeProvider.jsx`, `src/styles.css`, `demo/**`, `docs/**`, `scripts/**`, `.github/**` | Modules 1–4 |

Keep each pull request inside one module whenever possible.

## Local Setup

```bash
git clone https://github.com/Mike008-Div/stellar_payment_ui.git
cd stellar_payment_ui
npm run setup
```

See [docs/install.md](docs/install.md) for Rust/Soroban prerequisites and Windows notes.

## Running Tests & Checks

```bash
npm test              # Vitest + jsdom unit tests
npm run build         # Build ESM/CJS library and CSS bundle
npm run demo:build    # Build the demo application
npm run lint          # Syntax & JSON checks
npm run docs:check    # Verify relative Markdown links
npm run contract:format
npm run contract:test
npm run contract:build
```

- Every bug fix needs a test that fails before the fix and passes after it.
- Unit tests must run offline using mocked Horizon/Soroban/wallet responses without hitting Testnet.

## Claiming an Issue

1. Browse [ISSUES.md](ISSUES.md) or [GitHub Issues](https://github.com/Mike008-Div/stellar_payment_ui/issues) (`good first issue`, `trivial`, `medium`, `high`, `Stellar Wave`).
2. **Comment on the issue to claim it and wait for maintainer assignment** before starting a PR.
3. Check the issue body and [ISSUES.md](ISSUES.md) for **overlapping or related issues** before writing code.

## Pull Request Rules

1. **One issue per PR.** Keep changes scoped to the claimed issue.
2. Branch from `main` (e.g. `fix/index-dts-exports` or `test/escrow-lifecycle`).
3. Include `Closes #<number>` in your PR description.
4. Ensure all relevant checks pass locally (`npm test`, `npm run build`, `npm run demo:build`, `npm run lint`, `npm run docs:check`, and `npm run contract:format` / `npm run contract:test` if Rust files are changed).
5. Update `docs/` and add a bullet under `[Unreleased]` in [CHANGELOG.md](CHANGELOG.md) for user-facing changes.
6. Keep `SendPayment` as a direct classic Horizon payment; keep Soroban escrow interactions isolated to `useEscrowContract` and `contracts/escrow`.
7. Only submit code you have read, run, and can explain. Never commit `.vscode/tasks.json` or install-time hooks in `package.json` (see [SECURITY.md](SECURITY.md)).

## License

Contributions are licensed under the [MIT License](LICENSE).
