# Module 2: Wallet Adapters (`module:wallets`)

## Owned Files

- `src/hooks/useFreighter.js` — Wraps `@stellar/freighter-api` (`isConnected`, `requestAccess`, `signTransaction`).
- `src/hooks/useAlbedo.js` — Wraps `window.albedo` or optional `@albedo-link/intent` (`publicKey`, `tx`), returning `walletType: "albedo"`.
- `src/hooks/useXBull.js` — Wraps `window.xBullSDK || window.xbull` (`getPublicKey`, `signXDR`), returning `walletType: "xbull"`.
- `src/hooks/useWallet.js` — Instantiates all three adapters and exposes `{ activeWalletType, selectWallet, supportedWallets, wallets, ...activeAdapter }`. `selectWallet(type)` throws an error listing `supportedWallets` when `type` isn't one of them.

## Adapter Shape

Every adapter exposes:

```js
{
  publicKey,
  available,
  connecting,
  error,
  connect,
  disconnect,
  signTransaction,
}
```

Components such as `<SendPayment />` only depend on `publicKey` and `signTransaction(xdr, opts)`, making wallets interchangeable.
