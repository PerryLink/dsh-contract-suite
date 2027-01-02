# dsh-contract-suite

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Install-only-Vertrags-Suite für DeepSeek Harness: installiert gepinnte Versionen von `dsh-legal-intake` und `dsh-legal-clause` mit einem Befehl inklusive Offline-Selbstprüfung.**

![dsh-contract-suite Plugin-Karte](docs/assets/dsh-contract-suite-plugins-card-2026-12-13.png)

DSH `>=0.4.0-rc.1 <0.5.0-0` (kompatibel mit PTC `0.4.1-alpha.1`) · Node `^24.22.3 || >=26.13.1` · Apache-2.0

## Überblick

`dsh-contract-suite` ist ein **Install-only-Bundle**, das `dsh-legal-intake` (`0.2.2`) und `dsh-legal-clause` (`0.2.3`) gepinnt in ein DeepSeek-Harness-Profil einbindet. Die Suite registriert keine eigenen Tools, liest keine Verträge, tätigt keine Netzwerk- oder Modellaufrufe und prüft offline `2/2 resolved`.

## Schnellstart

1. Suite installieren:

```sh
dsh plugin --profile <profile> add dsh-contract-suite
```

2. Offline-Selbstprüfung ausführen:

```sh
node samples/quickstart/run.mjs
```

> **Hinweis**: Die Suite registriert keine eigenen Tools; beim Entfernen bleiben beide Mitglieds-Plugins unabhängig installiert.

![dsh-contract-suite Schnellstart-Ausgabe](docs/assets/quickstart.png)

Deinstallation: `dsh plugin --profile <profile> remove dsh-contract-suite`.

## Kernfunktionen

- **Ein-Befehl-Bundle**: Installiert `dsh-legal-intake` und `dsh-legal-clause` gemeinsam.
- **Exaktes Version-Pinning**: Meldet Abweichungen als `E_SUITE_VERSION_MISMATCH`.
- **Bidirektionaler Patch-Abgleich**: Prüft `cordis.patch.yml` gegen `dependencies` (`E_SUITE_PATCH_MISMATCH`).
- **Keine Tool-Fläche & Offline-Prüfung**: Liest nur 3 lokale Dateien ohne Schreib- oder Netzwerkzugriff.

## Funktionsweise

![dsh-contract-suite Abgleichdiagramm](docs/assets/dsh-contract-suite-flow-v5-light.svg)

Der Host wendet `cordis.patch.yml` auf das Profil an; das Offline-Skript gleicht Patch, gepinnte `dependencies` und aufgelöste Versionen auf `2/2 resolved` ab.

## Befehle, Tools und Oberfläche

Keine eigenen Laufzeit-Tools; alle Funktionen stammen von den Mitgliedern:

| Mitglied / Skript | Version / Befehl | Zweck |
|---|---|---|
| `dsh-legal-intake` | `0.2.2` | Vertragsanfragen-Eingang und Klassifikation |
| `dsh-legal-clause` | `0.2.3` | Klauselbaum- und Playbook-Prüfung |
| Offline-Selbstprüfung | `node samples/quickstart/run.mjs --check` | Abgleich gegen Golden-JSON |
| Suite-Prüfung | `pnpm run check` | Prüft veröffentlichte Mitgliedsversionen |

## Konfiguration

Keine eigenen Konfigurationsschlüssel. Details und Fehlercodes in [docs/configuration.md](docs/configuration.md).

```yaml
- insert:
    - id: dsh-legal-intake
      name: dsh-legal-intake
    - id: dsh-legal-clause
      name: dsh-legal-clause
```

## Sicherheitsgrenzen, Berechtigungen und bekannte Einschränkungen

- **Keine Schreib- und Netzwerkzugriffe**: Liest keine Kundenverträge und ruft keine Modelle auf.
- **Grenzen**: Reines Bundling und Pinning; bei Bedarf an nur einem Mitglied dieses direkt installieren.

## Kompatibilität

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (kompatibel mit PTC `0.4.1-alpha.1`)
- **Node.js**: `^24.22.3 || >=26.13.1` (reines ESM, kein Build-Schritt)
- **Gepinnte Abhängigkeiten**: `dsh-legal-intake@0.2.2`, `dsh-legal-clause@0.2.3`

## Erweiterungen und fortgeschrittene Nutzung

`node samples/quickstart/run.mjs --json` liefert maschinenlesbare Ausgabe; `node scripts/acceptance.mjs` reproduziert alle Prüfungen aus `ACCEPTANCE.csv`.

## FAQ

- **Warum erscheinen keine Tools namens `dsh-contract-suite`?**
  Es handelt sich um ein Install-only-Bundle; die Tools stammen von `dsh-legal-intake` und `dsh-legal-clause`.
- **Kann ein Mitglied separat aktualisiert werden?**
  Nicht empfohlen (`E_SUITE_VERSION_MISMATCH`); bitte auf das nächste Suite-Release warten.
- **Entfernt die Deinstallation auch beide Mitglieder?**
  Nein, beide bleiben unabhängig erhalten.

## Ökosystem und Interoperabilität

Bündelt `dsh-legal-intake` und `dsh-legal-clause` und ergänzt `dsh-contract-renewal` sowie `dsh-docx-redline`. Gesamtkatalog in [docs/family.md](docs/family.md).

## Entwicklung und Lizenz

- Lokale Prüfung: `pnpm test`, `pnpm run quickstart`, `pnpm run gate`, `pnpm run check:readmes`
- Lizenz: Apache-2.0 ([LICENSE](LICENSE))
