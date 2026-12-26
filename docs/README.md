# Stellar Payment UI Documentation

Welcome to the documentation for **Stellar Payment UI**.

## Getting Started

- [Installation & Prerequisites](install.md) — Peer dependencies, `npm run setup`, demo app, Rust/Soroban prerequisites, and Dev Container
- [Configuration Reference](configuration.md) — `configureNetwork`, `configureSorobanRpc`, component props, wallet hooks, and theming variables
- [Architecture](architecture.md) — Component/hook dataflow, classic Horizon vs Soroban RPC split, and module boundaries
- [Troubleshooting](troubleshooting.md) — Wallet detection issues, Soroban polling timeouts, lockfile/test setup, and Windows Rust linker notes

## Modules

- [Module 1: Payment UI Components (`module:components`)](modules/components.md)
- [Module 2: Wallet Adapters (`module:wallets`)](modules/wallets.md)
- [Module 3: Horizon, RPC & Types (`module:network-rpc`)](modules/network-rpc.md)
- [Module 4: Soroban Escrow (`module:escrow`)](modules/escrow.md)
- [Module 5: Theming, Demo & DX (`module:theming-dx`)](modules/theming-dx.md)

## Project Links

- [Main README](../README.md)
- [Escrow Contract README](../contracts/escrow/README.md)
- [Contributing Guide](../CONTRIBUTING.md)
- [Scoped Issues Backlog](../ISSUES.md)
- [Security Policy](../SECURITY.md)
