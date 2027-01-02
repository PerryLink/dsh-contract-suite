# dsh-contract-suite

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Install-only contract operations suite for DeepSeek Harness: installs pinned versions of `dsh-legal-intake` and `dsh-legal-clause` in one command with an offline member-resolution check.**

![dsh-contract-suite installed plugin card in DeepSeek Harness Web UI](docs/assets/dsh-contract-suite-plugins-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` (compatible with `0.4.1-alpha.1` PTC default mode) · Node `^24.22.3 || >=26.13.1` · Apache-2.0
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm total downloads: **4,651** (2026-10-31 to 2026-12-21, [official API](https://api.npmjs.org/downloads/point/2026-10-31:2026-12-21/dsh-contract-suite); raw npm count incl. CI/mirrors/bots)
<!-- /automd:npm-downloads -->

## Overview

`dsh-contract-suite` is an **install-only bundle** that installs and pins `dsh-legal-intake` (`0.2.2`) and `dsh-legal-clause` (`0.2.3`) into a single DeepSeek Harness profile. The suite itself registers zero tools, reads no customer contracts, makes zero network calls, and ships an offline self-check confirming `2/2 resolved` across `cordis.patch.yml` and `package.json#dependencies`.

## Quick Start

1. Install the suite:

```sh
dsh plugin --profile <profile> add dsh-contract-suite
```

2. Verify profile registration and run the offline self-check:

```sh
# macOS / Linux
dsh --profile <profile> --dump-config | grep dsh-contract-suite
# Windows PowerShell
dsh --profile <profile> --dump-config | Select-String dsh-contract-suite

node samples/quickstart/run.mjs
```

> **Bundle lifecycle note**: This package is an install-only bundle and **registers zero tools of its own** (contract intake and clause review tools come from the 2 member plugins). Uninstalling the suite removes only the bundle row — **both member plugins remain installed** until removed individually.

3. Verify in chat:

```text
Install the contract operations suite (intake and clause review), verify both member packages resolve, and list their pinned versions.
```

![dsh-contract-suite quickstart output](docs/assets/quickstart.png)

To uninstall, run `dsh plugin --profile <profile> remove dsh-contract-suite` (removes the suite row only; member packages remain independently installed).

## Core Capabilities

- **One-command bundle**: Installs `dsh-legal-intake` and `dsh-legal-clause` together without tracking package names and versions separately.
- **Exact version pinning**: Pins member versions in `package.json#dependencies` and flags drift with `E_SUITE_VERSION_MISMATCH`.
- **Bidirectional patch reconciliation**: Cross-checks `cordis.patch.yml` against `dependencies` and raises `E_SUITE_PATCH_MISMATCH` on missing, extra, or mismatched rows.
- **Zero tool surface & offline check**: Adds no tools, commands, or HTTP routes; `samples/quickstart/run.mjs` inspects only three local files with zero writes and zero network calls.

## How It Works

![dsh-contract-suite reconciliation diagram](docs/assets/dsh-contract-suite-flow-v5-light.svg)

When installed, the host applies `cordis.patch.yml` to insert both member plugin rows into the target profile. The offline self-check reconciles the patch manifest, pinned `dependencies`, and resolved member versions to verify `2/2 resolved`.

## Commands, Tools & UI

This suite exposes no runtime tools of its own; contract intake and clause review tools are provided by the member plugins:

| Member / Script | Pin / Command | Purpose |
|---|---|---|
| `dsh-legal-intake` | `0.2.2` | Contract request intake and triage member plugin |
| `dsh-legal-clause` | `0.2.3` | Contract clause and playbook review member plugin |
| Offline self-check | `node samples/quickstart/run.mjs --check` | Verifies member rows and pinned versions against golden JSON |
| Suite check | `pnpm run check` | Runs suite tests and gate checks |

## Configuration

The suite defines no Config schema or runtime keys; configure each member plugin per its own repository README. See [docs/configuration.md](docs/configuration.md) for the patch manifest and error codes.

```yaml
- insert:
    - id: dsh-legal-intake
      name: dsh-legal-intake
    - id: dsh-legal-clause
      name: dsh-legal-clause
```

## Security Boundaries, Permissions & Known Limitations

- **Zero writes & zero network**: Installation and offline checks write no files, read no customer contracts, and perform no network or model calls.
- **Scope**: Bundling and version pinning only; performs no OCR, CLM, or e-sign integration. If you only need one member plugin, install it directly instead.

## Compatibility

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (compatible with `0.4.1-alpha.1` PTC default mode)
- **Node.js**: `^24.22.3 || >=26.13.1` (pure ESM, no build step)
- **Pinned dependencies**: `dsh-legal-intake@0.2.2`, `dsh-legal-clause@0.2.3`

## Extensions & Advanced Usage

Run `node samples/quickstart/run.mjs --json` for machine-readable member resolution output, or run `node scripts/acceptance.mjs` to reproduce the public checks recorded in `ACCEPTANCE.csv`.

## FAQ

- **Why are there no tools named `dsh-contract-suite` after installation?**
  This is an install-only suite with zero tool surface; runtime tools come directly from `dsh-legal-intake` and `dsh-legal-clause`.
- **Should I upgrade one member plugin independently?**
  No. Upgrading a member independently triggers `E_SUITE_VERSION_MISMATCH`; wait for a new suite release to move both pinned versions together.
- **Does uninstalling `dsh-contract-suite` remove the two member plugins?**
  No. Member plugins remain independent and can be removed individually if desired.

## Ecosystem & Interoperability

Bundles `dsh-legal-intake` and `dsh-legal-clause`, and pairs with `dsh-contract-renewal` and `dsh-docx-redline` for contract operations. See the full 99-plugin catalog in [docs/family.md](docs/family.md).

## Development & License

- Local verification: `pnpm run check` (`node scripts/check.mjs`) and `pnpm test`
- License: Apache-2.0 (see [LICENSE](LICENSE))

<!-- automd:footer -->
© PerryLink · Apache-2.0 · [GitHub](https://github.com/PerryLink/dsh-contract-suite)
<!-- /automd:footer -->
