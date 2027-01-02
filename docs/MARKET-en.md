# Contract Ops Suite (dsh-contract-suite)

Install-only bundle for DeepSeek Harness that installs and pins `dsh-legal-intake` (`0.2.2`) and `dsh-legal-clause` (`0.2.3`) in one command, with an offline member-resolution self-check (`2/2 resolved`).

## When to Use

- Bootstrapping a contract intake and clause/playbook review profile in one step
- Preventing version drift (`E_SUITE_VERSION_MISMATCH`) or patch/dependency mismatch (`E_SUITE_PATCH_MISMATCH`)

## Core Capabilities

- **One-Command Bundle**: Installs both `dsh-legal-intake` and `dsh-legal-clause` via `cordis.patch.yml`.
- **Exact Pinning & Bidirectional Reconciliation**: Cross-checks `cordis.patch.yml`, `package.json#dependencies`, and resolved member versions.
- **Zero Tool Surface, Zero Writes, Zero Network**: Registers no tools of its own, reads no contracts, and makes no model or network calls.

## Try This First

> Install the contract operations suite (intake and clause review), verify both member packages resolve, and list their pinned versions.

## Scope Notice

Uninstalling `dsh-contract-suite` removes only the bundle row; both member plugins remain independently installed until removed separately.
