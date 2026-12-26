# Issues Backlog

This file mirrors all **75 scoped issues** (**70 open**, **5 closed**) filed on [GitHub Issues](https://github.com/Mike008-Div/stellar_payment_ui/issues) with identical issue numbers, titles, and labels.

## Summary

- **Total**: 75 issues (60% `trivial`: 45, 29% `medium`: 22, 11% `high`: 8)
- **Good first issues**: 8 (labeled `good first issue`)
- **Labels on every issue**: `bug`/`enhancement` + `module:<name>` + `trivial`/`medium`/`high` + `Stellar Wave`

| Module | Label | Trivial | Medium | High | Total |
|---|---|---|---|---|---|
| [Module 1 — Payment UI Components](#module-1-payment-ui-components) | `module:components` | 9 | 5 | 1 | 15 |
| [Module 2 — Wallet Adapters](#module-2-wallet-adapters) | `module:wallets` | 9 | 4 | 2 | 15 |
| [Module 3 — Horizon, RPC & Types](#module-3-horizon-rpc-types) | `module:network-rpc` | 9 | 5 | 1 | 15 |
| [Module 4 — Soroban Escrow](#module-4-soroban-escrow) | `module:escrow` | 9 | 4 | 2 | 15 |
| [Module 5 — Theming, Demo & DX](#module-5-theming-demo-dx) | `module:theming-dx` | 9 | 4 | 2 | 15 |

> Comment on an issue to claim it and wait for assignment before opening a PR. See [CONTRIBUTING.md](CONTRIBUTING.md).

---

## Module 1 — Payment UI Components

### Effort: `trivial` (9)

#### [#41 — Replace hardcoded 'Confirming with Freighter...' text in SendPayment](https://github.com/Mike008-Div/stellar_payment_ui/issues/41) (Closed by PR #128)

**Labels:** `bug`, `module:components`, `trivial`, `Stellar Wave`, `good first issue`

**Problem:** `src/components/SendPayment.jsx` hardcodes `Confirming with Freighter...` in its submit button while sending, even when the user connected via Albedo or xBull.

**What to do:** Update the sending state label in `src/components/SendPayment.jsx` to wallet-agnostic text (`Confirming with wallet...`) or an optional `walletName` prop.

**Acceptance criteria:**
- [ ] `SendPayment.jsx` no longer mentions Freighter by default
- [ ] `src/components/__tests__/SendPayment.test.jsx` asserts wallet-agnostic loading text

#### [#42 — Derive Stellar Expert explorer links from active network passphrase](https://github.com/Mike008-Div/stellar_payment_ui/issues/42)

**Labels:** `bug`, `module:components`, `trivial`, `Stellar Wave`, `good first issue`

**Problem:** `src/components/SendPayment.jsx` and `src/components/TransactionHistory.jsx` hardcode `https://stellar.expert/explorer/testnet/tx/...` even when `configureNetwork` targets `Networks.PUBLIC`.

**What to do:** Add a helper (e.g. `getExplorerTxUrl(hash)` using `getNetworkPassphrase()`) that selects `public` vs `testnet` on `stellar.expert`.

**Acceptance criteria:**
- [ ] Explorer links point to `/explorer/public/tx/` when `Networks.PUBLIC` is configured
- [ ] Unit tests cover both Testnet and Mainnet URLs

#### [#43 — Add Copied! visual feedback on ReceiveQR copy button](https://github.com/Mike008-Div/stellar_payment_ui/issues/43)

**Labels:** `enhancement`, `module:components`, `trivial`, `Stellar Wave`

**Problem:** `src/components/ReceiveQR.jsx` calls `navigator.clipboard.writeText(publicKey)`, and should verify accessible aria-live feedback and button label timing.

**What to do:** Add unit tests in `src/components/__tests__/ReceiveQR.test.jsx` mocking `navigator.clipboard.writeText` and verifying the `"Copied"` status announcement resets cleanly.

**Acceptance criteria:**
- [ ] Clipboard button triggers `aria-live="polite"` feedback
- [ ] `ReceiveQR.test.jsx` tests copy success and timer cleanup

#### [#44 — Add unit tests for ErrorBoundary fallback render function and onReset](https://github.com/Mike008-Div/stellar_payment_ui/issues/44)

**Labels:** `enhancement`, `module:components`, `trivial`, `Stellar Wave`

**Problem:** `src/components/__tests__/ErrorBoundary.test.jsx` tests default fallback rendering, but does not test custom `fallback(error, reset)` render functions, `onError`, or `onReset` callbacks.

**What to do:** Add tests in `src/components/__tests__/ErrorBoundary.test.jsx` exercising `fallback` render function, `onError`, and clicking Reset (`onReset`).

**Acceptance criteria:**
- [ ] `ErrorBoundary.test.jsx` covers custom render-prop fallback and reset lifecycle
- [ ] `npm test` passes

#### [#45 — Handle non-numeric or zero amounts in Balance formatting](https://github.com/Mike008-Div/stellar_payment_ui/issues/45)

**Labels:** `bug`, `module:components`, `trivial`, `Stellar Wave`

**Problem:** `src/components/Balance.jsx` formats balances with `Number(nativeBalance.balance).toLocaleString(...)`, which displays `NaN` if a mocked or malformed Horizon balance string is non-numeric.

**What to do:** Guard `Number.isFinite` in `src/components/Balance.jsx` before formatting native and trustline balances.

**Acceptance criteria:**
- [ ] Malformed balance strings fall back safely instead of rendering `NaN`
- [ ] `Balance.test.jsx` tests zero and malformed balance values

#### [#46 — Disable quick-amount preset chips while SendPayment is submitting](https://github.com/Mike008-Div/stellar_payment_ui/issues/46)

**Labels:** `enhancement`, `module:components`, `trivial`, `Stellar Wave`

**Problem:** In `src/components/SendPayment.jsx`, the `5`, `25`, `100` quick-amount preset buttons remain clickable while `sending` is `true`.

**What to do:** Add `disabled={sending || !sourcePublicKey}` to the quick-amount preset buttons and input fields in `src/components/SendPayment.jsx`.

**Acceptance criteria:**
- [ ] Preset chips cannot mutate `amount` mid-submission
- [ ] `SendPayment.test.jsx` verifies disabled state during submission

#### [#47 — Add aria-label and role attributes to Balance and ReceiveQR skeletons](https://github.com/Mike008-Div/stellar_payment_ui/issues/47)

**Labels:** `enhancement`, `module:components`, `trivial`, `Stellar Wave`

**Problem:** Loading skeleton placeholders in `Balance.jsx`, `ReceiveQR.jsx`, and `TransactionHistory.jsx` lack `aria-busy="true"` / `aria-label="Loading..."` for screen readers.

**What to do:** Add `role="status"` and `aria-busy="true"` with accessible loading labels to skeleton containers in `Balance.jsx`, `ReceiveQR.jsx`, and `TransactionHistory.jsx`.

**Acceptance criteria:**
- [ ] Screen-reader status attributes exist on all 3 loading skeletons
- [ ] Existing tests pass alongside new accessibility assertions

#### [#48 — Prevent negative or empty limit values in TransactionHistory](https://github.com/Mike008-Div/stellar_payment_ui/issues/48)

**Labels:** `enhancement`, `module:components`, `trivial`, `Stellar Wave`

**Problem:** `TransactionHistory({ publicKey, limit = 10 })` in `src/components/TransactionHistory.jsx` passes `limit` straight to Horizon without clamping `1..200`.

**What to do:** Clamp `limit` to `Math.min(200, Math.max(1, Number(limit) || 10))` in `src/components/TransactionHistory.jsx`.

**Acceptance criteria:**
- [ ] Out-of-range `limit` values (`0`, `-5`, `500`) are safely clamped
- [ ] Unit test verifies Horizon receives clamped limit

#### [#49 — Add manual refresh trigger to Balance component](https://github.com/Mike008-Div/stellar_payment_ui/issues/49)

**Labels:** `enhancement`, `module:components`, `trivial`, `Stellar Wave`

**Problem:** `Balance.jsx` exposes `pollMs` via `useStellarAccount`, but users cannot manually trigger `refresh()` from the widget UI.

**What to do:** Add an optional `showRefresh` prop (default `false` or icon button) in `src/components/Balance.jsx` wired to `refresh()`.

**Acceptance criteria:**
- [ ] Clicking the refresh button calls `refresh()` once
- [ ] `Balance.test.jsx` tests `refresh()` invocation

### Effort: `medium` (5)

#### [#50 — Validate Stellar G... recipient address and positive amount in SendPayment](https://github.com/Mike008-Div/stellar_payment_ui/issues/50)

**Labels:** `enhancement`, `module:components`, `medium`, `Stellar Wave`

**Problem:** `SendPayment.jsx` relies solely on HTML `required` before calling `server.loadAccount` and `signTransaction`, sending invalid addresses or `0`/`-5` amounts to Horizon.

**What to do:** Validate `StrKey.isValidEd25519PublicKey(destination)` and positive decimal `amount` (<= 7 decimal places) before building the transaction in `src/components/SendPayment.jsx`.

**Acceptance criteria:**
- [ ] Invalid recipient address or non-positive amount sets a clear inline error without calling `signTransaction`
- [ ] `SendPayment.test.jsx` tests valid and invalid recipient/amount inputs

#### [#51 — Add comprehensive unit tests for TransactionHistory component](https://github.com/Mike008-Div/stellar_payment_ui/issues/51)

**Labels:** `enhancement`, `module:components`, `medium`, `Stellar Wave`

**Problem:** `src/components/TransactionHistory.jsx` has zero unit tests covering empty, loading, error, `create_account`, outgoing/incoming rows, and `Load More` pagination.

**What to do:** Create `src/components/__tests__/TransactionHistory.test.jsx` mocking `getServer()` from `src/lib/horizon.js`.

**Acceptance criteria:**
- [ ] Tests cover empty, loading, error, `create_account`, incoming/outgoing, and `Load More` cursor pagination
- [ ] `npm test` passes

#### [#52 — Support text, ID, and hash memos in SendPayment](https://github.com/Mike008-Div/stellar_payment_ui/issues/52)

**Labels:** `enhancement`, `module:components`, `medium`, `Stellar Wave`

**Problem:** `SendPayment.jsx` always calls `Memo.text(memo)` (limited to 28 characters) and cannot send `Memo.id` or `Memo.hash` memos required by exchanges.

**What to do:** Add an optional `memoType` selector (`text`, `id`, `hash`) in `src/components/SendPayment.jsx` with format validation per memo type.

**Acceptance criteria:**
- [ ] Supports `Memo.text`, `Memo.id` (unsigned 64-bit integer), and `Memo.hash` (64-char hex)
- [ ] `SendPayment.test.jsx` verifies each memo type builds the expected `Memo`

#### [#53 — Preserve asset selection and validate signTransaction error cancellation cleanly](https://github.com/Mike008-Div/stellar_payment_ui/issues/53)

**Labels:** `enhancement`, `module:components`, `medium`, `Stellar Wave`

**Problem:** If a user cancels signing in their wallet extension during `SendPayment`, raw SDK/extension errors may bubble inconsistently.

**What to do:** Normalize wallet rejection/cancellation vs Horizon submission errors in `SendPayment.jsx` (`catch`) and add tests for `onError` and `onSuccess` callbacks.

**Acceptance criteria:**
- [ ] `onError` receives a normalized `Error` when signing rejects
- [ ] `SendPayment.test.jsx` tests both `onSuccess` and `onError` paths

#### [#54 — Add path_payment_strict_send or swap quote preview option in SendPayment](https://github.com/Mike008-Div/stellar_payment_ui/issues/54)

**Labels:** `enhancement`, `module:components`, `medium`, `Stellar Wave`

**Problem:** Teams accepting USDC while users hold XLM often need cross-asset payment support, whereas `SendPayment.jsx` only supports direct `Operation.payment`.

**What to do:** Add an optional `destinationAsset` / path-payment mode or separate helper in `SendPayment.jsx` using Horizon `strictSendPaths`.

**Acceptance criteria:**
- [ ] Same-asset default behavior remains unchanged
- [ ] Cross-asset path discovery and `Operation.pathPaymentStrictSend` are covered by unit tests

### Effort: `high` (1)

#### [#55 — Add full accessibility (a11y) audit and keyboard navigation tests for all components](https://github.com/Mike008-Div/stellar_payment_ui/issues/55)

**Labels:** `enhancement`, `module:components`, `high`, `Stellar Wave`

**Problem:** Components lack automated accessibility assertions (landmark roles, label-input associations, focus management, contrast checks) in the test suite.

**What to do:** Add vitest-axe (or DOM accessibility rule assertions) across `Balance`, `ReceiveQR`, `SendPayment`, `TransactionHistory`, and `ErrorBoundary`.

**Acceptance criteria:**
- [ ] All 5 core components pass automated a11y checks in `npm test`
- [ ] Keyboard-only form submission and pagination work without traps

---

## Module 2 — Wallet Adapters

### Effort: `trivial` (9)

#### [#56 — Return walletType: 'freighter' from useFreighter hook](https://github.com/Mike008-Div/stellar_payment_ui/issues/56) (Closed by PR #129)

**Labels:** `bug`, `module:wallets`, `trivial`, `Stellar Wave`, `good first issue`

**Problem:** `src/index.d.ts` requires `walletType: string` on `WalletAdapter`, and `useAlbedo` / `useXBull` return `walletType`, but `useFreighter` in `src/hooks/useFreighter.js` omits `walletType`.

**What to do:** Add `walletType: "freighter"` to the returned object in `src/hooks/useFreighter.js`.

**Acceptance criteria:**
- [ ] `useFreighter().walletType === "freighter"`
- [ ] All three wallet hooks match `WalletAdapter` shape

#### [#57 — Handle missing error.message safely in useFreighter and useXBull](https://github.com/Mike008-Div/stellar_payment_ui/issues/57)

**Labels:** `bug`, `module:wallets`, `trivial`, `Stellar Wave`, `good first issue`

**Problem:** `useFreighter.js` and `useXBull.js` call `setError(err.message)` assuming `err` is always an `Error` object, which sets `undefined` if a wallet extension rejects with a string.

**What to do:** Normalize caught errors via `err?.message || String(err)` in `useFreighter.js`, `useAlbedo.js`, and `useXBull.js`.

**Acceptance criteria:**
- [ ] String rejections from wallet extensions populate `error` as a non-empty string
- [ ] Unit tests cover string and `Error` rejections

#### [#58 — Clear stale error state on disconnect across all wallet hooks](https://github.com/Mike008-Div/stellar_payment_ui/issues/58)

**Labels:** `bug`, `module:wallets`, `trivial`, `Stellar Wave`

**Problem:** `disconnect()` in `useFreighter.js`, `useAlbedo.js`, and `useXBull.js` resets `publicKey` to `null` but leaves previous `error` messages displayed.

**What to do:** Call `setError(null)` inside `disconnect()` across all three wallet hooks.

**Acceptance criteria:**
- [ ] Calling `disconnect()` clears both `publicKey` and `error`
- [ ] Unit tests verify `error === null` after `disconnect()`

#### [#59 — Guard Freighter availability check against unmounted state updates](https://github.com/Mike008-Div/stellar_payment_ui/issues/59)

**Labels:** `enhancement`, `module:wallets`, `trivial`, `Stellar Wave`

**Problem:** `useFreighter.js` calls `freighterApi.isConnected().then(...)` inside `useEffect` without a `cancelled` flag if the component unmounts before resolution.

**What to do:** Track an `active = true` / cleanup `active = false` guard inside `useEffect` in `src/hooks/useFreighter.js`.

**Acceptance criteria:**
- [ ] No state update fires after unmount
- [ ] Unit test verifies unmount during pending `isConnected()`

#### [#60 — Support Freighter v2/v3 response shapes cleanly in useFreighter](https://github.com/Mike008-Div/stellar_payment_ui/issues/60)

**Labels:** `enhancement`, `module:wallets`, `trivial`, `Stellar Wave`

**Problem:** `useFreighter.js` checks `access?.address || access?.publicKey || access` without checking `access?.error` returned by newer `@stellar/freighter-api` versions.

**What to do:** Check `if (access?.error) throw new Error(access.error)` and `if (result?.error) throw new Error(result.error)` in `src/hooks/useFreighter.js`.

**Acceptance criteria:**
- [ ] `{ error: "User declined" }` from Freighter throws a descriptive `Error`
- [ ] Unit test covers both object-error and thrown-error shapes

#### [#61 — Reject invalid walletType in useWallet selectWallet](https://github.com/Mike008-Div/stellar_payment_ui/issues/61)

**Labels:** `enhancement`, `module:wallets`, `trivial`, `Stellar Wave`

**Problem:** `selectWallet(type)` in `src/hooks/useWallet.js` updates `activeWalletType` without verifying `type` is in `supportedWallets`, which would crash on `wallets[activeWalletType]`.

**What to do:** Validate `supportedWallets.includes(type)` in `selectWallet` (`src/hooks/useWallet.js`) and throw or ignore invalid wallet types cleanly.

**Acceptance criteria:**
- [ ] `selectWallet("unknown")` throws a clear error listing `supportedWallets`
- [ ] Unit test covers invalid `selectWallet` input

#### [#62 — Pass networkPassphrase automatically in useFreighter signTransaction](https://github.com/Mike008-Div/stellar_payment_ui/issues/62)

**Labels:** `enhancement`, `module:wallets`, `trivial`, `Stellar Wave`

**Problem:** `useFreighter.js` forwards `{ address: publicKey, ...opts }` to `freighterApi.signTransaction`, omitting `networkPassphrase: getNetworkPassphrase()` when callers omit `opts`.

**What to do:** Default `networkPassphrase: getNetworkPassphrase()` in `useFreighter.js` `signTransaction` (overridable via `opts`).

**Acceptance criteria:**
- [ ] `signTransaction(xdr)` includes `networkPassphrase` from `src/lib/horizon.js`
- [ ] Explicit `opts.networkPassphrase` overrides the default

#### [#63 — Detect late-injected xBull browser extension on window load](https://github.com/Mike008-Div/stellar_payment_ui/issues/63)

**Labels:** `enhancement`, `module:wallets`, `trivial`, `Stellar Wave`

**Problem:** `useXBull.js` checks `window.xBullSDK || window.xbull` only once during initial `useEffect` mount, missing extensions that inject slightly after mount.

**What to do:** Re-check `window.xBullSDK || window.xbull` inside `connect()` and `signTransaction()` as well as mount in `src/hooks/useXBull.js`.

**Acceptance criteria:**
- [ ] `useXBull` succeeds if `window.xBullSDK` becomes defined after initial mount
- [ ] Unit test simulates delayed `window.xBullSDK` injection

#### [#64 — Clear error state when switching wallets via selectWallet](https://github.com/Mike008-Div/stellar_payment_ui/issues/64)

**Labels:** `enhancement`, `module:wallets`, `trivial`, `Stellar Wave`

**Problem:** Switching from a failed Freighter connection to Albedo via `useWallet.selectWallet` leaves the user seeing the previous adapter's state.

**What to do:** Ensure `useWallet` exposes clean per-wallet state and documents/resets transient errors cleanly on `selectWallet`.

**Acceptance criteria:**
- [ ] `useWallet` unit test verifies switching between `freighter`, `albedo`, and `xbull`

### Effort: `medium` (4)

#### [#65 — Add unit tests for useFreighter, useAlbedo, useXBull, and useWallet](https://github.com/Mike008-Div/stellar_payment_ui/issues/65)

**Labels:** `enhancement`, `module:wallets`, `medium`, `Stellar Wave`

**Problem:** `src/hooks/` has zero automated unit tests across all four wallet hooks.

**What to do:** Add `src/hooks/__tests__/wallets.test.js` using `@testing-library/react` `renderHook` and mocked `@stellar/freighter-api` / `window.albedo` / `window.xBullSDK`.

**Acceptance criteria:**
- [ ] Tests cover connect, disconnect, signTransaction, error paths, and `useWallet` switching
- [ ] `npm test` passes offline

#### [#66 — Persist last-selected wallet adapter in localStorage (opt-in)](https://github.com/Mike008-Div/stellar_payment_ui/issues/66)

**Labels:** `enhancement`, `module:wallets`, `medium`, `Stellar Wave`

**Problem:** Reloading a page resets `useWallet()` back to `initialWallet` (`"freighter"`) even if the user previously chose Albedo or xBull.

**What to do:** Add an optional `{ storageKey }` parameter to `useWallet(initialWallet, options)` that safely reads/writes `window.localStorage` when provided.

**Acceptance criteria:**
- [ ] When `storageKey` is set, selected wallet persists across remounts
- [ ] Works safely in SSR/private browsing when `localStorage` throws

#### [#67 — Disconnect inactive wallet when switching via useWallet.selectWallet](https://github.com/Mike008-Div/stellar_payment_ui/issues/67)

**Labels:** `enhancement`, `module:wallets`, `medium`, `Stellar Wave`

**Problem:** If a user connects Freighter and calls `selectWallet("albedo")`, Freighter's `publicKey` remains populated inside `wallets.freighter`.

**What to do:** Optionally disconnect the previously active wallet inside `selectWallet` (or guard `selectWallet` cleanly) and document the behavior.

**Acceptance criteria:**
- [ ] Switching active wallet does not leave stale active keys
- [ ] Unit test covers switching while connected

#### [#68 — Expose signAuthEntry capability flag on WalletAdapter interface](https://github.com/Mike008-Div/stellar_payment_ui/issues/68)

**Labels:** `enhancement`, `module:wallets`, `medium`, `Stellar Wave`

**Problem:** Wallet adapters currently only expose `signTransaction`, without indicating whether `signAuthEntry` or multi-network signing is supported.

**What to do:** Add optional `capabilities: { signTransaction: true, networkDetection: boolean }` metadata to `useFreighter`, `useAlbedo`, `useXBull`, and `WalletAdapter` in `src/index.d.ts`.

**Acceptance criteria:**
- [ ] Each adapter exposes accurate `capabilities` metadata
- [ ] `src/index.d.ts` documents `WalletCapabilities`

### Effort: `high` (2)

#### [#69 — Detect wallet network mismatch against configured Stellar network](https://github.com/Mike008-Div/stellar_payment_ui/issues/69)

**Labels:** `enhancement`, `module:wallets`, `high`, `Stellar Wave`

**Problem:** If Freighter is set to Mainnet while the app called `configureNetwork` for Testnet, transactions fail obscurely on signature or submission.

**What to do:** Query `freighterApi.getNetwork()` / `getNetworkDetails()` in `useFreighter.js` (and expose `walletNetwork` / `networkMismatch` on `useWallet`) comparing against `getNetworkPassphrase()`.

**Acceptance criteria:**
- [ ] `networkMismatch` becomes `true` when wallet network differs from `getNetworkPassphrase()`
- [ ] Demo bar and `SendPayment` can warn users before signing
- [ ] Unit tests mock mismatched network responses

#### [#70 — Add Stellar Wallets Kit / Lobstr / Rabet adapter interface guide and hook](https://github.com/Mike008-Div/stellar_payment_ui/issues/70)

**Labels:** `enhancement`, `module:wallets`, `high`, `Stellar Wave`

**Problem:** Consumers wanting Lobstr or WalletConnect-based Stellar wallets have to hand-roll a custom hook matching `WalletAdapter`.

**What to do:** Add a `useCustomWallet(adapter)` or Lobstr/Rabet adapter hook conforming to `WalletAdapter` and document custom adapter wiring.

**Acceptance criteria:**
- [ ] New adapter conforms to `WalletAdapter` and works seamlessly with `SendPayment`
- [ ] Unit tests cover connect and sign flows

---

## Module 3 — Horizon, RPC & Types

### Effort: `trivial` (9)

#### [#71 — Reconcile NetworkConfig and UseStellarAccountResult in src/index.d.ts](https://github.com/Mike008-Div/stellar_payment_ui/issues/71) (Closed by PR #130)

**Labels:** `bug`, `module:network-rpc`, `trivial`, `Stellar Wave`, `good first issue`

**Problem:** `src/index.d.ts` declares `NetworkConfig.networkPassphrase` while `src/lib/horizon.js` reads `passphrase`, and declares `UseStellarAccountResult.refetch` while `src/hooks/useStellarAccount.js` returns `refresh`.

**What to do:** Update `NetworkConfig` (`passphrase?: string`) and `UseStellarAccountResult` (`refresh: () => Promise<void>`) in `src/index.d.ts` to match runtime JS.

**Acceptance criteria:**
- [ ] `src/index.d.ts` matches `horizon.js` and `useStellarAccount.js` parameter/return names
- [ ] TypeScript check passes against sample usage

#### [#72 — Export useEscrowContract and configureSorobanRpc types in src/index.d.ts](https://github.com/Mike008-Div/stellar_payment_ui/issues/72)

**Labels:** `bug`, `module:network-rpc`, `trivial`, `Stellar Wave`

**Problem:** `src/index.js` exports `useEscrowContract` and `configureSorobanRpc`, which are missing from `src/index.d.ts`, while `src/index.d.ts` declares `getServer` and `getNetworkPassphrase` which `src/index.js` does not export.

**What to do:** Align `src/index.js` and `src/index.d.ts` exports so every public JS symbol has accurate `.d.ts` declarations and vice versa.

**Acceptance criteria:**
- [ ] `useEscrowContract`, `configureSorobanRpc`, `getServer`, and `getNetworkPassphrase` match between `src/index.js` and `src/index.d.ts`
- [ ] Unit test checks export parity

#### [#73 — Validate non-empty URL in configureSorobanRpc](https://github.com/Mike008-Div/stellar_payment_ui/issues/73)

**Labels:** `bug`, `module:network-rpc`, `trivial`, `Stellar Wave`

**Problem:** `configureSorobanRpc(url)` in `src/lib/soroban.js` assigns `rpcUrl = url` even if `url` is `undefined` or blank, causing delayed crashes in `new rpc.Server(rpcUrl)`.

**What to do:** Guard `if (!url || typeof url !== "string") throw new Error(...)` in `configureSorobanRpc` (`src/lib/soroban.js`).

**Acceptance criteria:**
- [ ] Passing empty/invalid URL to `configureSorobanRpc` throws immediately
- [ ] Unit test verifies valid and invalid URLs

#### [#74 — Add resetNetworkDefaults helper for tests in src/lib/horizon.js and soroban.js](https://github.com/Mike008-Div/stellar_payment_ui/issues/74)

**Labels:** `enhancement`, `module:network-rpc`, `trivial`, `Stellar Wave`

**Problem:** Module-level singletons in `horizon.js` and `soroban.js` persist across tests once `configureNetwork` or `configureSorobanRpc` is called.

**What to do:** Add `getSorobanRpcUrl()` / test reset helpers or allow reading current URL cleanly without mutating production defaults.

**Acceptance criteria:**
- [ ] Tests can assert and restore default Testnet Horizon and Soroban RPC URLs cleanly

#### [#75 — Map 404 Account Not Found Horizon error to a friendly message in useStellarAccount](https://github.com/Mike008-Div/stellar_payment_ui/issues/75)

**Labels:** `enhancement`, `module:network-rpc`, `trivial`, `Stellar Wave`

**Problem:** Unfunded Testnet accounts return a raw Horizon 404 response object in `useStellarAccount.js`, showing cryptic error text in `Balance`.

**What to do:** Detect HTTP `404` (`err?.response?.status === 404`) in `src/hooks/useStellarAccount.js` and format `"Account not found on this network (may need funding)"`.

**Acceptance criteria:**
- [ ] 404 Horizon responses produce a human-friendly message
- [ ] Unit test verifies 404 vs generic network error formatting

#### [#76 — Export getNetworkPassphrase and getServer from src/index.js](https://github.com/Mike008-Div/stellar_payment_ui/issues/76)

**Labels:** `enhancement`, `module:network-rpc`, `trivial`, `Stellar Wave`

**Problem:** `src/index.d.ts` already declares `getServer()` and `getNetworkPassphrase()`, but `src/index.js` omits them from re-exports.

**What to do:** Re-export `getServer` and `getNetworkPassphrase` from `./lib/horizon.js` in `src/index.js`.

**Acceptance criteria:**
- [ ] Consumers can import `getServer` and `getNetworkPassphrase` from `"stellar-payment-ui"`
- [ ] Matches `src/index.d.ts`

#### [#77 — Make Soroban transaction polling interval and maxAttempts configurable](https://github.com/Mike008-Div/stellar_payment_ui/issues/77)

**Labels:** `enhancement`, `module:network-rpc`, `trivial`, `Stellar Wave`

**Problem:** `submitSorobanTransaction` in `src/lib/soroban.js` hardcodes `attempts < 15` and `1500` ms sleep, making unit tests slow unless timers are mocked.

**What to do:** Accept optional `{ maxAttempts = 15, pollIntervalMs = 1500 }` in `submitSorobanTransaction(signedXdr, options = {})`.

**Acceptance criteria:**
- [ ] Callers and tests can pass short intervals/attempts without changing defaults
- [ ] Unit tests verify polling `NOT_FOUND` -> `SUCCESS` and `FAILED`

#### [#78 — Clear error and balances immediately when publicKey becomes null in useStellarAccount](https://github.com/Mike008-Div/stellar_payment_ui/issues/78)

**Labels:** `enhancement`, `module:network-rpc`, `trivial`, `Stellar Wave`

**Problem:** `useStellarAccount(null)` clears `account` and `error`, and should be unit tested for disconnect transitions after an error state.

**What to do:** Add unit tests in `src/hooks/__tests__/useStellarAccount.test.js` covering connected -> error -> disconnected (`publicKey = null`) transitions.

**Acceptance criteria:**
- [ ] Disconnecting clears `account`, `balances`, and `error` cleanly
- [ ] `npm test` passes

#### [#79 — Allow Horizon server allowHttp option in configureNetwork for local quickstart](https://github.com/Mike008-Div/stellar_payment_ui/issues/79)

**Labels:** `enhancement`, `module:network-rpc`, `trivial`, `Stellar Wave`

**Problem:** `new Horizon.Server(horizonUrl)` in `src/lib/horizon.js` rejects `http://localhost:8000` unless `{ allowHttp: true }` is passed.

**What to do:** Accept optional `allowHttp` (or auto-enable when `horizonUrl.startsWith("http://")`) in `configureNetwork` (`src/lib/horizon.js`).

**Acceptance criteria:**
- [ ] `configureNetwork({ horizonUrl: "http://localhost:8000" })` succeeds without throwing `Cannot connect to insecure Horizon`
- [ ] Unit test covers local HTTP URLs

### Effort: `medium` (5)

#### [#80 — Protect useStellarAccount async reads against stale responses on publicKey change](https://github.com/Mike008-Div/stellar_payment_ui/issues/80)

**Labels:** `bug`, `module:network-rpc`, `medium`, `Stellar Wave`

**Problem:** In `src/hooks/useStellarAccount.js`, if `publicKey` changes while an earlier `loadAccount` request is in flight, the slower response can overwrite state for the newer account.

**What to do:** Track an incrementing request ID (`useRef`) or `isMounted`/cancelled token inside `useStellarAccount.js` so stale responses are discarded.

**Acceptance criteria:**
- [ ] Slow response for old `publicKey` never overwrites state after `publicKey` changes
- [ ] Unit test simulates out-of-order async resolutions

#### [#81 — Add TypeScript tsc --noEmit verification test for src/index.d.ts](https://github.com/Mike008-Div/stellar_payment_ui/issues/81)

**Labels:** `enhancement`, `module:network-rpc`, `medium`, `Stellar Wave`

**Problem:** `src/index.d.ts` is hand-authored with no `tsconfig.json` or `tsc --noEmit` check in CI, allowing type drift against `src/index.js`.

**What to do:** Add `typescript` to `devDependencies`, a `tsconfig.typecheck.json` validating `src/index.d.ts` and a type-test file, and run `npm run typecheck` in CI.

**Acceptance criteria:**
- [ ] `npm run typecheck` verifies every export in `src/index.js` matches `src/index.d.ts`
- [ ] CI fails if `.d.ts` declarations drift

#### [#82 — Add unit tests for src/lib/horizon.js and src/lib/soroban.js](https://github.com/Mike008-Div/stellar_payment_ui/issues/82)

**Labels:** `enhancement`, `module:network-rpc`, `medium`, `Stellar Wave`

**Problem:** `src/lib/horizon.js` and `src/lib/soroban.js` have zero unit tests covering `buildContractCall`, `submitSorobanTransaction`, and `configureNetwork`.

**What to do:** Create `src/lib/__tests__/network.test.js` mocking `Horizon.Server` and `rpc.Server` to test transaction preparation, polling, `ERROR`, and `FAILED` statuses.

**Acceptance criteria:**
- [ ] Tests cover `configureNetwork`, `configureSorobanRpc`, `buildContractCall`, and `submitSorobanTransaction`
- [ ] `npm test` passes offline

#### [#83 — Add timeout and bounded retry policy for Horizon read requests](https://github.com/Mike008-Div/stellar_payment_ui/issues/83)

**Labels:** `enhancement`, `module:network-rpc`, `medium`, `Stellar Wave`

**Problem:** Horizon reads in `useStellarAccount.js` and `TransactionHistory.jsx` have no timeout or transient 5xx/429 retry logic.

**What to do:** Add a lightweight `withHorizonRetry` helper in `src/lib/horizon.js` for idempotent GET reads with bounded backoff and timeout.

**Acceptance criteria:**
- [ ] Transient 503/429 Horizon responses retry up to 2 times while 404 fails immediately
- [ ] Unit tests verify retry and abort behavior

#### [#84 — Surface detailed Soroban simulation diagnostics in buildContractCall](https://github.com/Mike008-Div/stellar_payment_ui/issues/84)

**Labels:** `enhancement`, `module:network-rpc`, `medium`, `Stellar Wave`

**Problem:** If `sorobanServer.prepareTransaction(tx)` fails due to simulation errors, `src/lib/soroban.js` propagates raw RPC errors without extracting contract error codes.

**What to do:** Inspect simulation error payloads in `src/lib/soroban.js` (including `EscrowContract` `Error(Contract, #N)` codes) and surface readable error messages.

**Acceptance criteria:**
- [ ] Simulation failures surface readable diagnostics rather than opaque RPC objects
- [ ] Unit tests cover simulation error formatting

### Effort: `high` (1)

#### [#85 — Provide deterministic Horizon and Soroban RPC mock fixtures for consumers](https://github.com/Mike008-Div/stellar_payment_ui/issues/85)

**Labels:** `enhancement`, `module:network-rpc`, `high`, `Stellar Wave`

**Problem:** Contributors and downstream apps writing tests against `stellar-payment-ui` have to hand-craft mock Horizon account and payment payloads.

**What to do:** Add documented JSON/JS test fixtures under `src/test-utils/` (excluded from main bundle or documented) and use them across component and hook tests.

**Acceptance criteria:**
- [ ] Deterministic fixtures cover native + trustline accounts, payments, `create_account`, and escrow structs
- [ ] All component & hook suites reuse fixtures cleanly

---

## Module 4 — Soroban Escrow

### Effort: `trivial` (9)

#### [#86 — Remove unused nativeToScVal import in useEscrowContract.js](https://github.com/Mike008-Div/stellar_payment_ui/issues/86) (Closed by PR #131)

**Labels:** `bug`, `module:escrow`, `trivial`, `Stellar Wave`, `good first issue`

**Problem:** `src/hooks/useEscrowContract.js` imports `nativeToScVal` on line 2 but never calls it directly.

**What to do:** Clean up unused imports in `src/hooks/useEscrowContract.js` (or use explicit `nativeToScVal` / `xdr.ScVal` conversions for numeric contract args).

**Acceptance criteria:**
- [ ] No unused imports remain in `src/hooks/useEscrowContract.js`
- [ ] `npm run lint` and `npm run build` pass

#### [#87 — Reject self-escrow (payer == payee) or zero duration in useEscrowContract](https://github.com/Mike008-Div/stellar_payment_ui/issues/87)

**Labels:** `bug`, `module:escrow`, `trivial`, `Stellar Wave`

**Problem:** `createEscrow` in `src/hooks/useEscrowContract.js` submits transactions even when `releaseAfterSeconds <= 0` or `amount <= 0`, wasting simulation RPC calls before the contract rejects them.

**What to do:** Validate `Number(amount) > 0`, `releaseAfterSeconds > 0 && releaseAfterSeconds <= 30 * 86400`, and valid `payee` / `assetContractId` addresses client-side before `buildContractCall`.

**Acceptance criteria:**
- [ ] Invalid amount or deadline throws a clear error before calling `buildContractCall`
- [ ] Unit test verifies client-side guard

#### [#88 — Replace deprecated env.register_contract in EscrowContract tests](https://github.com/Mike008-Div/stellar_payment_ui/issues/88)

**Labels:** `enhancement`, `module:escrow`, `trivial`, `Stellar Wave`

**Problem:** `contracts/escrow/src/lib.rs` uses `env.register_contract(None, EscrowContract)` which emits deprecation warnings under `soroban-sdk 22.0.0`.

**What to do:** Update test registration to `env.register(EscrowContract, ())` in `contracts/escrow/src/lib.rs` and enable `-D warnings` in CI clippy.

**Acceptance criteria:**
- [ ] `cargo clippy -p stellar-payment-escrow --all-targets -- -D warnings` passes cleanly
- [ ] `npm run contract:test` passes

#### [#89 — Add EscrowContract::get test for EscrowNotFound](https://github.com/Mike008-Div/stellar_payment_ui/issues/89)

**Labels:** `enhancement`, `module:escrow`, `trivial`, `Stellar Wave`

**Problem:** `contracts/escrow/src/lib.rs` only has `create_rejects_invalid_amount_and_deadline` and does not test `client.try_get(&999)` returning `Error::EscrowNotFound`.

**What to do:** Add a Rust unit test verifying `client.try_get(&0)` returns `Err(Ok(Error::EscrowNotFound))` on an empty contract.

**Acceptance criteria:**
- [ ] `npm run contract:test` verifies `EscrowNotFound` on missing IDs

#### [#90 — Expose EscrowStatus labels helper for UI rendering](https://github.com/Mike008-Div/stellar_payment_ui/issues/90)

**Labels:** `enhancement`, `module:escrow`, `trivial`, `Stellar Wave`

**Problem:** `useEscrowContract.js` returns raw `scValToNative` values for `fetchEscrow`, leaving consumers (`demo/src/App.jsx`) to parse enum variants manually.

**What to do:** Add a small `formatEscrowStatus` / normalization helper in `useEscrowContract.js` and document the returned shape in `docs/modules/escrow.md`.

**Acceptance criteria:**
- [ ] Normalized status strings (`Created`, `Funded`, `Released`, `Refunded`) render cleanly in `demo/`
- [ ] Unit test covers enum normalization

#### [#91 — Validate escrowId is a non-negative integer in useEscrowContract](https://github.com/Mike008-Div/stellar_payment_ui/issues/91)

**Labels:** `enhancement`, `module:escrow`, `trivial`, `Stellar Wave`

**Problem:** `fundEscrow`, `releaseEscrow`, `refundEscrow`, and `fetchEscrow` in `src/hooks/useEscrowContract.js` pass `Number(escrowId)` without checking for `NaN` or negative numbers.

**What to do:** Validate `Number.isInteger(Number(escrowId)) && Number(escrowId) >= 0` before building `u32` contract calls.

**Acceptance criteria:**
- [ ] Negative or non-integer `escrowId` fails cleanly with a clear error
- [ ] Unit test covers `"abc"` and `-1`

#### [#92 — Avoid hardcoded fallback publicKey failure when Escrow read simulation runs disconnected](https://github.com/Mike008-Div/stellar_payment_ui/issues/92)

**Labels:** `enhancement`, `module:escrow`, `trivial`, `Stellar Wave`

**Problem:** `fetchEscrow` in `src/hooks/useEscrowContract.js` falls back to `"GBBD47..."` for Horizon `loadAccount`, which fails if that Testnet account does not exist on Futurenet/localnet.

**What to do:** Allow passing an optional `readSourcePublicKey` config to `useEscrowContract` and improve the disconnected read error message.

**Acceptance criteria:**
- [ ] Custom `readSourcePublicKey` overrides the Testnet fallback
- [ ] Documented in `docs/modules/escrow.md`

#### [#93 — Add release and refund event emissions in EscrowContract](https://github.com/Mike008-Div/stellar_payment_ui/issues/93)

**Labels:** `enhancement`, `module:escrow`, `trivial`, `Stellar Wave`

**Problem:** `contracts/escrow/src/lib.rs` updates storage state on `create`, `fund`, `release`, and `refund` without publishing Soroban events for indexers.

**What to do:** Emit structured `env.events().publish(...)` topics/data for `created`, `funded`, `released`, and `refunded` transitions.

**Acceptance criteria:**
- [ ] Contract tests assert emitted events using `env.events().all()`
- [ ] `npm run contract:test` and `npm run contract:build` pass

#### [#94 — Add cargo fmt and WASM size reporting to CI contracts job](https://github.com/Mike008-Div/stellar_payment_ui/issues/94)

**Labels:** `enhancement`, `module:escrow`, `trivial`, `Stellar Wave`

**Problem:** `.github/workflows/ci.yml` builds the WASM binary without logging its compiled size.

**What to do:** Print `stellar_payment_escrow.wasm` size in the `contracts` CI job and document expected size in `contracts/escrow/README.md`.

**Acceptance criteria:**
- [ ] CI logs compiled WASM byte size
- [ ] `contracts/escrow/README.md` stays accurate

### Effort: `medium` (4)

#### [#95 — Encode explicit Soroban ScVal types and decimals in useEscrowContract](https://github.com/Mike008-Div/stellar_payment_ui/issues/95)

**Labels:** `bug`, `module:escrow`, `medium`, `Stellar Wave`

**Problem:** `createEscrow`, `fundEscrow`, `releaseEscrow`, `refundEscrow`, and `fetchEscrow` pass raw JS numbers/bigints and `Address` instances into `buildContractCall`, which uses generic `nativeToScVal(arg)` (defaulting JS numbers to `f64`/`i32` instead of `u32`/`u64`/`i128`) and hardcodes `10_000_000` (7 decimals).

**What to do:** Encode `escrow_id` as `nativeToScVal(id, { type: "u32" })`, `amount` as `nativeToScVal(stroops, { type: "i128" })`, `release_after` as `nativeToScVal(ts, { type: "u64" })`, and `Address` via `.toScVal()`, plus accept optional `decimals = 7`.

**Acceptance criteria:**
- [ ] Every `EscrowContract` method receives exact `u32`/`u64`/`i128`/`Address` `ScVal` types matching `contracts/escrow/src/lib.rs`
- [ ] Unit test inspects generated `ScVal` XDR switches for `create`, `fund`, `release`, `refund`, and `get`

#### [#96 — Expand EscrowContract Rust unit tests for full create/fund/release/refund lifecycle](https://github.com/Mike008-Div/stellar_payment_ui/issues/96)

**Labels:** `enhancement`, `module:escrow`, `medium`, `Stellar Wave`

**Problem:** `contracts/escrow/src/lib.rs` only has 1 test (`create_rejects_invalid_amount_and_deadline`); `fund`, `release`, `refund`, `get`, token transfers, `DeadlineNotReached`, and `InvalidStatus` are completely untested.

**What to do:** Register a Stellar Asset Contract (`env.register_stellar_asset_contract_v2`) in `contracts/escrow/src/lib.rs` tests and cover happy paths plus every `Error` variant and ledger timestamp jump (`env.ledger().with_mut(...)`).

**Acceptance criteria:**
- [ ] Tests cover `create`, `fund`, `release`, `refund`, `get`, `InvalidStatus`, and `DeadlineNotReached`
- [ ] Token balances of payer, contract, and payee are asserted after each transition
- [ ] `npm run contract:test` passes

#### [#97 — Add unit tests for useEscrowContract hook](https://github.com/Mike008-Div/stellar_payment_ui/issues/97)

**Labels:** `enhancement`, `module:escrow`, `medium`, `Stellar Wave`

**Problem:** `src/hooks/useEscrowContract.js` has no JS unit tests covering loading states, missing wallet/contractId errors, or method arguments.

**What to do:** Add `src/hooks/__tests__/useEscrowContract.test.js` mocking `src/lib/soroban.js` (`buildContractCall`, `submitSorobanTransaction`, `getSorobanServer`).

**Acceptance criteria:**
- [ ] Tests verify `createEscrow`, `fundEscrow`, `releaseEscrow`, `refundEscrow`, `fetchEscrow`, and error propagation
- [ ] `npm test` passes

#### [#98 — Support mutual-consent cancellation or payee-authorized refund in EscrowContract](https://github.com/Mike008-Div/stellar_payment_ui/issues/98)

**Labels:** `enhancement`, `module:escrow`, `medium`, `Stellar Wave`

**Problem:** Currently only `payer` can call `refund` after `release_after`, with no way for `payee` to cancel/refund early.

**What to do:** Add `cancel(env, escrow_id)` requiring `escrow.payee.require_auth()` while `Funded` to return funds to `payer` before the deadline.

**Acceptance criteria:**
- [ ] `cancel` returns `Funded` tokens to `payer` and transitions status to `Refunded`
- [ ] Unauthorized callers fail auth checks
- [ ] Rust unit tests cover `cancel` success and error states

### Effort: `high` (2)

#### [#99 — Add authorization-failure tests (without mock_all_auths) for EscrowContract](https://github.com/Mike008-Div/stellar_payment_ui/issues/99)

**Labels:** `enhancement`, `module:escrow`, `high`, `Stellar Wave`

**Problem:** Using only `env.mock_all_auths()` in `contracts/escrow/src/lib.rs` does not verify that `payer.require_auth()` actually rejects calls from `payee` or an attacker.

**What to do:** Add negative authorization tests using `mock_auths` / explicit `MockAuth` in `contracts/escrow/src/lib.rs` proving `create`, `fund`, `release`, and `refund` reject non-payer signers.

**Acceptance criteria:**
- [ ] Non-payer attempts on `create`, `fund`, `release`, and `refund` trap on auth verification
- [ ] `npm run contract:test` passes

#### [#100 — Add end-to-end Soroban escrow integration test script against local quickstart](https://github.com/Mike008-Div/stellar_payment_ui/issues/100)

**Labels:** `enhancement`, `module:escrow`, `high`, `Stellar Wave`

**Problem:** There is no automated integration test verifying `useEscrowContract` / `soroban.js` against a real compiled `stellar_payment_escrow.wasm` deployment.

**What to do:** Add an opt-in `npm run test:integration` script that deploys `stellar_payment_escrow.wasm` to a local Soroban RPC node and runs `create -> fund -> release` and `refund`.

**Acceptance criteria:**
- [ ] Integration suite runs cleanly against local quickstart node
- [ ] Documented in `docs/modules/escrow.md` and `CONTRIBUTING.md`

---

## Module 5 — Theming, Demo & DX

### Effort: `trivial` (9)

#### [#101 — Expose setTheme in ThemeProvider context value](https://github.com/Mike008-Div/stellar_payment_ui/issues/101) (Closed by PR #132)

**Labels:** `bug`, `module:theming-dx`, `trivial`, `Stellar Wave`, `good first issue`

**Problem:** `ThemeContext` in `src/components/ThemeProvider.jsx` initializes `{ theme: "dark", setTheme: () => {} }`, but `<ThemeContext.Provider value={value}>` only passes `{ theme }`, making `useTheme().setTheme` `undefined` at runtime.

**What to do:** Track optional uncontrolled state or forward an `onThemeChange` / `setTheme` callback in `ThemeProvider` (`src/components/ThemeProvider.jsx`) so `useTheme()` returns `{ theme, setTheme }`.

**Acceptance criteria:**
- [ ] `useTheme().setTheme` is a callable function inside `<ThemeProvider>`
- [ ] Unit test verifies theme switching via `useTheme().setTheme("light")`

#### [#102 — Add unit tests for ThemeProvider and useTheme](https://github.com/Mike008-Div/stellar_payment_ui/issues/102)

**Labels:** `enhancement`, `module:theming-dx`, `trivial`, `Stellar Wave`, `good first issue`

**Problem:** `src/components/ThemeProvider.jsx` has zero unit tests verifying `data-stellar-theme`, `customTheme` CSS variable injection, and `className` forwarding.

**What to do:** Create `src/components/__tests__/ThemeProvider.test.jsx` testing `light`/`dark` attributes, `customTheme`, and `useTheme()`.

**Acceptance criteria:**
- [ ] `ThemeProvider.test.jsx` covers attributes, inline CSS vars, and context values
- [ ] `npm test` passes

#### [#103 — Wire demo/.env.example variables into demo/src/App.jsx](https://github.com/Mike008-Div/stellar_payment_ui/issues/103)

**Labels:** `enhancement`, `module:theming-dx`, `trivial`, `Stellar Wave`

**Problem:** `.env.example` documents `VITE_HORIZON_URL`, `VITE_SOROBAN_RPC_URL`, `VITE_ESCROW_CONTRACT_ID`, and `VITE_NATIVE_ASSET_CONTRACT_ID`, while `demo/src/App.jsx` hardcodes defaults directly.

**What to do:** Read `import.meta.env.VITE_*` with fallback to the existing Testnet defaults in `demo/src/App.jsx` and call `configureSorobanRpc` if provided.

**Acceptance criteria:**
- [ ] `demo/src/App.jsx` honors `VITE_*` env vars while preserving zero-config Testnet defaults
- [ ] `npm run demo:build` passes

#### [#104 — Replace native alert() calls in demo/src/App.jsx with inline status banner](https://github.com/Mike008-Div/stellar_payment_ui/issues/104)

**Labels:** `enhancement`, `module:theming-dx`, `trivial`, `Stellar Wave`

**Problem:** `demo/src/App.jsx` uses blocking `window.alert(...)` on escrow creation errors and results.

**What to do:** Replace `alert()` calls in `demo/src/App.jsx` with an accessible inline status banner (`role="status"` / `role="alert"`).

**Acceptance criteria:**
- [ ] Zero `alert()` calls remain in `demo/src/App.jsx`
- [ ] `npm run demo:build` succeeds

#### [#105 — Document all --stellar-* CSS custom properties in docs/modules/theming-dx.md](https://github.com/Mike008-Div/stellar_payment_ui/issues/105)

**Labels:** `enhancement`, `module:theming-dx`, `trivial`, `Stellar Wave`

**Problem:** `src/styles.css` defines numerous `--stellar-*` variables, but contributors must read all 809 lines of CSS to discover overrideable token names.

**What to do:** List the complete `--stellar-*` token table (surfaces, text, accents, borders, radii) in `docs/modules/theming-dx.md`.

**Acceptance criteria:**
- [ ] Token table matches `src/styles.css` custom properties accurately
- [ ] `npm run docs:check` passes

#### [#106 — Support system theme preference when ThemeProvider theme='auto'](https://github.com/Mike008-Div/stellar_payment_ui/issues/106)

**Labels:** `enhancement`, `module:theming-dx`, `trivial`, `Stellar Wave`

**Problem:** `ThemeProvider.jsx` JSDoc advertises `@param {"dark" | "light" | "auto"}`, yet `src/styles.css` has no `prefers-color-scheme` rule for `data-stellar-theme="auto"`.

**What to do:** Add `@media (prefers-color-scheme: light)` rules for `[data-stellar-theme="auto"]` in `src/styles.css` (or resolve `matchMedia` in `ThemeProvider.jsx`).

**Acceptance criteria:**
- [ ] `theme="auto"` adapts cleanly to light and dark color schemes
- [ ] `npm run build` passes

#### [#107 — Add mobile viewport responsiveness checks for SendPayment and TransactionHistory CSS](https://github.com/Mike008-Div/stellar_payment_ui/issues/107)

**Labels:** `enhancement`, `module:theming-dx`, `trivial`, `Stellar Wave`

**Problem:** `src/styles.css` defines layout grids and `.stellar-ui-history-item` rows without verified small-screen wrapping rules below 420px.

**What to do:** Review and tighten `@media (max-width: 480px)` rules in `src/styles.css` so amounts, copy buttons, and quick chips wrap without horizontal overflow.

**Acceptance criteria:**
- [ ] No horizontal overflow at 375px viewport width
- [ ] `npm run build` and `npm run demo:build` pass

#### [#108 — Add demo/ script checks to root scripts/lint.mjs](https://github.com/Mike008-Div/stellar_payment_ui/issues/108)

**Labels:** `enhancement`, `module:theming-dx`, `trivial`, `Stellar Wave`

**Problem:** `scripts/lint.mjs` syntax-checks `src/` and `scripts/`, but skips `.jsx` compilation checks or `.css` brace/conflict sanity for `demo/src/`.

**What to do:** Ensure `scripts/lint.mjs` checks `demo/src/` conflict markers and JSON configs cleanly.

**Acceptance criteria:**
- [ ] `npm run lint` covers `demo/` files
- [ ] CI `lint` job passes

#### [#109 — Add rustfmt.toml at workspace root for contracts/escrow](https://github.com/Mike008-Div/stellar_payment_ui/issues/109)

**Labels:** `enhancement`, `module:theming-dx`, `trivial`, `Stellar Wave`

**Problem:** Root `Cargo.toml` relies on implicit `rustfmt` defaults without a pinned `rustfmt.toml`.

**What to do:** Add `rustfmt.toml` (`edition = "2021"`) at the repository root and verify `npm run contract:format` passes.

**Acceptance criteria:**
- [ ] `rustfmt.toml` exists at repo root
- [ ] `npm run contract:format` exits `0`

### Effort: `medium` (4)

#### [#110 — Add ESLint and Prettier setup across src/ and demo/](https://github.com/Mike008-Div/stellar_payment_ui/issues/110)

**Labels:** `enhancement`, `module:theming-dx`, `medium`, `Stellar Wave`

**Problem:** JavaScript/JSX linting currently checks syntax only (`node --check`) and does not catch unused hooks, missing hook deps, or React anti-patterns.

**What to do:** Configure ESLint (`eslint-plugin-react`, `eslint-plugin-react-hooks`) and Prettier check in `package.json` and run them in CI.

**Acceptance criteria:**
- [ ] `npm run lint` runs ESLint across `src/` and `demo/src/`
- [ ] CI `lint` job passes cleanly

#### [#111 — Add bundle size budget check in CI for dist/ outputs](https://github.com/Mike008-Div/stellar_payment_ui/issues/111)

**Labels:** `enhancement`, `module:theming-dx`, `medium`, `Stellar Wave`

**Problem:** `vite build` currently emits large chunks (`> 500 kB` warning on `demo/` due to `@stellar/stellar-sdk`) with no automated bundle-size tracking or budget gate.

**What to do:** Add a `scripts/check-bundle-size.mjs` script checking `dist/stellar-payment-ui.es.js` and `dist/style.css` sizes against thresholds and run it in CI after `npm run build`.

**Acceptance criteria:**
- [ ] `npm run check:bundle-size` reports gzipped and raw byte sizes
- [ ] Fails if bundle unexpectedly spikes above threshold

#### [#112 — Add component preview states (empty, loading, error, populated) to demo/](https://github.com/Mike008-Div/stellar_payment_ui/issues/112)

**Labels:** `enhancement`, `module:theming-dx`, `medium`, `Stellar Wave`

**Problem:** Developers viewing `demo/` cannot preview component error/loading/empty states without disconnecting wallets or breaking network requests.

**What to do:** Add a small 'State Preview' toggle panel or dedicated route in `demo/` exercising `Balance`, `ReceiveQR`, `SendPayment`, `TransactionHistory`, and `ErrorBoundary` states.

**Acceptance criteria:**
- [ ] Contributors can visually inspect loading, error, empty, and light/dark states in `npm run demo:dev`
- [ ] `npm run demo:build` passes

#### [#113 — Add Vitest test coverage reporting and threshold enforcement](https://github.com/Mike008-Div/stellar_payment_ui/issues/113)

**Labels:** `enhancement`, `module:theming-dx`, `medium`, `Stellar Wave`

**Problem:** `npm test` runs Vitest without coverage thresholds, making it easy to merge untested hooks or components.

**What to do:** Configure `@vitest/coverage-v8` in `vite.config.js` and add `npm run test:coverage`.

**Acceptance criteria:**
- [ ] `npm run test:coverage` outputs per-file coverage for `src/`
- [ ] Documented in `CONTRIBUTING.md`

### Effort: `high` (2)

#### [#114 — Set up Storybook for isolated component and theme verification](https://github.com/Mike008-Div/stellar_payment_ui/issues/114)

**Labels:** `enhancement`, `module:theming-dx`, `high`, `Stellar Wave`

**Problem:** Visual states across `light` and `dark` themes and `customTheme` overrides cannot be browsed in isolation outside `demo/`.

**What to do:** Configure Storybook (React + Vite) with stories for `Balance`, `ReceiveQR`, `SendPayment`, `TransactionHistory`, and `ErrorBoundary` plus a CI `build-storybook` check.

**Acceptance criteria:**
- [ ] Stories cover empty, loading, error, and populated states in both light and dark themes
- [ ] `npm run build-storybook` succeeds cleanly in CI

#### [#115 — Add npm release workflow with tarball smoke test and provenance](https://github.com/Mike008-Div/stellar_payment_ui/issues/115)

**Labels:** `enhancement`, `module:theming-dx`, `high`, `Stellar Wave`

**Problem:** `package.json` defines `main`, `module`, `types`, and `exports`, but there is no release workflow verifying `npm pack` contents or publishing tagged releases.

**What to do:** Add `.github/workflows/release.yml` on `v*.*.*` tags that runs tests, builds `dist/`, verifies `npm pack --dry-run` includes `dist/` + `src/index.d.ts`, and publishes with `--provenance`.

**Acceptance criteria:**
- [ ] Release workflow validates `exports` entrypoint resolution from packed tarball
- [ ] Creates GitHub Release notes automatically
