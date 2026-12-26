# Architecture

Stellar Payment UI separates classic Horizon payments from Soroban smart-contract escrow operations and keeps wallet signing behind a uniform adapter interface.

## System Flow

```mermaid
flowchart LR
  App["Host React App / demo/"] --> Components["Components (Balance, ReceiveQR, SendPayment, TransactionHistory, ErrorBoundary)"]
  App --> Theme["ThemeProvider + styles.css"]
  App --> Wallets["useWallet (useFreighter | useAlbedo | useXBull)"]
  Components --> HorizonLib["src/lib/horizon.js + useStellarAccount.js"]
  HorizonLib --> Horizon["Stellar Horizon API"]
  App --> EscrowHook["src/hooks/useEscrowContract.js"]
  EscrowHook --> SorobanLib["src/lib/soroban.js"]
  SorobanLib --> SorobanRPC["Soroban RPC"]
  SorobanRPC --> Contract["contracts/escrow (EscrowContract)"]
```

## Module Boundaries

1. **`module:components`**: Pure presentation and Horizon payment/history components. Components depend only on `{ publicKey, signTransaction }` rather than any specific wallet extension.
2. **`module:wallets`**: Browser wallet adapters (`useFreighter`, `useAlbedo`, `useXBull`) unified behind `useWallet(initialWallet)`.
3. **`module:network-rpc`**: Singleton Horizon & Soroban RPC helpers (`src/lib/horizon.js`, `src/lib/soroban.js`), `useStellarAccount`, and the public TypeScript surface (`src/index.d.ts`).
4. **`module:escrow`**: `EscrowContract` (`contracts/escrow/src/lib.rs`) and its React hook (`src/hooks/useEscrowContract.js`). Kept separate from `SendPayment` because Soroban calls require simulation (`prepareTransaction`) and RPC polling (`getTransaction`).
5. **`module:theming-dx`**: `ThemeProvider`, `--stellar-*` CSS tokens (`src/styles.css`), the Vite demo (`demo/`), docs, and CI workflows.
