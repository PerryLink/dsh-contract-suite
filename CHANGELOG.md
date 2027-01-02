# Changelog

## [Unreleased]

## [0.1.18] - 2027-01-02

- Docs: standardize the 11-language READMEs, market docs, and documentation gate.
- Release: patch version bump.

## [0.1.17] - 2026-12-27

- Compatibility: support DeepSeek Harness `0.4.0-rc.1` and Node `>=24.9.0 <25 || >=26.13.1`.

## [0.1.16] - 2026-12-24

- Compatibility: align with DeepSeek Harness 0.4.0-alpha.1 (`dsh-v0.4.0-alpha.1`); refresh devDependencies/toolchain pins, append-only peer/engines clauses, and the five-language README verification stamps.

## [0.1.15] - 2026-12-23

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.1.14] - 2026-12-21

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.1.13] - 2026-12-20

- Add v2 modules, tests and main-entry wiring.

## [0.1.12] - 2026-12-18

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.4 and refresh the README verification stamps; devDependencies/toolchain pins are aligned to 0.3.0-rc.4 (engines.dsh/peers only append >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.1.11] - 2026-12-15

### Fixed

- Security, correctness, documentation, and DSH 0.3.x compatibility fixes from the 2026-12-14 audit; peer dependencies and docs aligned to the 0.3 line.

## [0.1.10] - 2026-12-15

### Fixed

- Security, correctness, documentation, and DSH 0.3.x compatibility fixes from the 2026-12-14 audit; peer dependencies and docs aligned to the 0.3 line.

## [0.1.9] - 2026-12-14

### Fixed

- Regenerated the quickstart golden after the 0.1.8 version bump: `expected/result.json` still embedded `0.1.7`, so the documented quickstart command failed on a clean checkout (caught by the full-fleet README reproduction audit).

## [0.1.8] - 2026-12-13

### Changed

- Images: add a **real DSH Web UI screenshot** of the installed plugin — the Plugins → Installed detail page captured from an isolated `DSH_HOME` (`dsh plugin --profile web add`, then `dsh web`), showing the name, version and component status `2 total · 2 running`. All five READMEs link `docs/assets/dsh-contract-suite-plugins-card-2026-12-13.png`; the existing quickstart images keep their illustrative-mockup labels. `capture.json` and `screenshots.json` record the real capture (command, selectors, assertions, SHA-256). No code/API change.

## [0.1.7] - 2026-12-13

### Fixed

- Regenerated `samples/quickstart/expected/result.json`: the golden still embedded the 0.1.4 suite version after the 0.1.6 bump, so the README quickstart `--check` and `test/suite.test.mjs` failed with only `suite.version` differing.

## [0.1.6] - 2026-12-13

### Changed

- Image assets are now labelled as **Illustrative mockup** (frames rendered from real command output, not screenshots): README captions/alt text were corrected, and `capture.json`/`screenshots.json` record the illustrative flag. No code/API change.

## [0.1.5] - 2026-12-13

### Changed

- README language filenames switched from `README.<lang>.md` to `README-<lang>.md` so the npm package page selects `README.md` (npm takes the alphabetically last `README*` file). Five-language switch links, `package.json#files`, and packaging checks were updated accordingly. No code/API change.

## [0.1.4] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-rc.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.1.3] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-alpha.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-alpha.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).
- Install contract: restore the exact member pins (`dsh-legal-intake` 0.2.2, `dsh-legal-clause` 0.2.3) in `package.json`, refresh the quickstart synthetic profile and regenerate the golden result, and sync the pinned-member tables in the five READMEs and `SUITE.md`.

## [0.1.2] - 2026-12-05

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.4 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

## [0.1.1] - 2026-11-22

### Changed

- Marketplace display metadata: icon, localized title/description, author.

## [0.1.0] - 2026-11-22

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.1 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

## [0.1.0-alpha.6] — 2026-11-01

### Changed

- Member pins updated to the 2026-11-01 releases:
- `dsh-legal-intake` -> `0.1.0-alpha.7`
- `dsh-legal-clause` -> `0.1.0-alpha.9`

## [0.1.0-alpha.5] — 2026-11-01

### Changed

- Documentation: five-language fixture/acceptance links now resolve on npm; added specific related-checker/tool links.
- Marketplace metadata: taxonomy category, archetype, domains and status; docs page now shows the same.
- Added `SUITE.md` with member pins, install/uninstall/upgrade semantics.

All notable changes to `dsh-contract-suite` are documented here. The format follows Keep a Changelog; this project uses alpha versions.

## [0.1.0-alpha.4] — 2026-11-01

### Added

- Five-language READMEs: English, 简体中文, Español, Português, हिन्दी.
- Local workflow SVG at `docs/assets/dsh-contract-suite-flow.svg`.
- Family cross-links (domain index, checker family, `perrylink-dsh-kit`), compatibility, permissions, and related-work sections.
- Standard repository files: `SECURITY.md`, `PRIVACY.md`, `CODE_OF_CONDUCT.md`, `CONTRIBUTING.md`, and `icon.svg`.

### Changed

- README aligned with the PerryLink DSH checker/plugin family style; package remains public/synthetic, alpha, not GA.

## [Earlier]

Earlier alpha builds are available from npm and GitHub Releases; this file starts at the family-standard documentation wave.
