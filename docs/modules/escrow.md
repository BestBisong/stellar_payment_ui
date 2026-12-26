# Module 4: Soroban Escrow (`module:escrow`)

## Owned Files

- `contracts/escrow/Cargo.toml` — `stellar-payment-escrow` crate (`soroban-sdk = "22.0.0"`, `cdylib`).
- `contracts/escrow/src/lib.rs` — `EscrowContract` smart contract and unit tests.
- `contracts/escrow/README.md` — Contract lifecycle, build, and CLI deploy walkthrough.
- `src/hooks/useEscrowContract.js` — React hook `useEscrowContract(contractId, wallet)` exposing `createEscrow`, `fundEscrow`, `releaseEscrow`, `refundEscrow`, and `fetchEscrow`.

## `EscrowContract` Lifecycle (`contracts/escrow/src/lib.rs`)

| Method | Required Auth | State Transition | Errors |
|---|---|---|---|
| `create(payer, payee, asset, amount, release_after)` | `payer` | `-> Created` | `InvalidAmount (1)`, `InvalidDeadline (2)` |
| `fund(escrow_id)` | `escrow.payer` | `Created -> Funded` | `EscrowNotFound (3)`, `InvalidStatus (4)` |
| `release(escrow_id)` | `escrow.payer` | `Funded -> Released` | `EscrowNotFound (3)`, `InvalidStatus (4)` |
| `refund(escrow_id)` | `escrow.payer` | `Funded -> Refunded` (`now >= release_after`) | `EscrowNotFound (3)`, `InvalidStatus (4)`, `DeadlineNotReached (5)` |
| `get(escrow_id)` | None (read-only simulation) | — | `EscrowNotFound (3)` |

## Testing & Building

```bash
npm run contract:format
npm run contract:test
npm run contract:build
```
