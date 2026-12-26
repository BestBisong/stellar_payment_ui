# Security Policy

## Reporting a Vulnerability

Please report security vulnerabilities privately via [GitHub Private Vulnerability Reporting](https://github.com/Mike008-Div/stellar_payment_ui/security/advisories/new) instead of opening a public issue.

You can expect an acknowledgement within **5 business days** and a remediation plan once the report is confirmed.

## Scope & Contract Status

- **In scope**: React payment components (`src/components/`), wallet adapters (`src/hooks/`), Horizon/Soroban helpers (`src/lib/`), and the Soroban escrow contract (`contracts/escrow/`).
- **Pre-audit notice**: `contracts/escrow/src/lib.rs` (`EscrowContract`) has **not** undergone a formal third-party security audit. Review and test thoroughly on Testnet before using with real assets on Mainnet.
- **Out of scope**: Compromised browser wallet extensions, user-supplied RPC endpoints, or third-party upstream dependencies.

## Supply-Chain Safety for Contributors

- Every pull request runs [malware-guard.yml](.github/workflows/malware-guard.yml) and [security.yml](.github/workflows/security.yml).
- PRs that introduce `.vscode/tasks.json`, VS Code auto-run settings, npm lifecycle scripts (`preinstall`, `install`, `postinstall`, `prepare`), disguised font/binary payloads, external symlinks, or off-screen whitespace-padded code fail CI automatically and will be closed.
- Keep PRs strictly scoped to the files needed for the claimed issue.
- Protect your local workspace by setting `"task.allowAutomaticTasks": "off"` in VS Code/Cursor user settings and inspecting `package.json` scripts before installing dependencies.
