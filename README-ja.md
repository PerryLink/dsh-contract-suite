# dsh-contract-suite

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**DeepSeek Harness 向けのインストール専用契約法務スイート：1 コマンドで `dsh-legal-intake` と `dsh-legal-clause` の固定バージョンをまとめて導入し、オフライン構成照合を行います。**

![dsh-contract-suite プラグインカード](docs/assets/dsh-contract-suite-plugins-card-2026-12-13.png)

DSH `>=0.4.0-rc.1 <0.5.0-0`（`0.4.1-alpha.1` PTC デフォルトモード対応） · Node `^24.22.3 || >=26.13.1` · Apache-2.0

## 概要

`dsh-contract-suite` は **install-only バンドル** であり、`dsh-legal-intake`（`0.2.2`）と `dsh-legal-clause`（`0.2.3`）を単一の DeepSeek Harness プロファイルに一括導入・バージョン固定します。スイート自体はツールを登録せず、契約書を読まず、ネットワーク通信もモデル呼び出しも行いません。

## クイックスタート

1. スイートをインストールします：

```sh
dsh plugin --profile <profile> add dsh-contract-suite
```

2. オフライン自己検証を実行します：

```sh
node samples/quickstart/run.mjs
```

> **補足**：スイート自身はツールを登録しません。アンインストールしても 2 つのメンバープラグインは独立して残ります。

![dsh-contract-suite クイックスタート出力](docs/assets/quickstart.png)

アンインストール：`dsh plugin --profile <profile> remove dsh-contract-suite`。

## 主な機能

- **ワンコマンド導入**：`dsh-legal-intake` と `dsh-legal-clause` をまとめて導入します。
- **厳密なバージョン固定**：`package.json#dependencies` で固定し、差異があれば `E_SUITE_VERSION_MISMATCH` を報告します。
- **双方向パッチ照合**：`cordis.patch.yml` と `dependencies` の不一致を `E_SUITE_PATCH_MISMATCH` で検出します。
- **ツール面ゼロ＆オフライン検証**：書き込み・通信なしで `2/2 resolved` を確認します。

## 仕組み

![dsh-contract-suite 照合フロー図](docs/assets/dsh-contract-suite-flow-v5-light.svg)

インストール時に `cordis.patch.yml` が 2 つのメンバーをプロファイルへ追加し、オフライン検証スクリプトがパッチ定義・依存固定・解決済みバージョンの 3 面を照合します。

## コマンド・ツール・UI

スイート固有のランタイムツールはありません。実機能はメンバープラグインが提供します：

| メンバー / スクリプト | 固定版 / コマンド | 用途 |
|---|---|---|
| `dsh-legal-intake` | `0.2.2` | 法務依頼の受付・分類メンバー |
| `dsh-legal-clause` | `0.2.3` | 条項ツリー・Playbook 監査メンバー |
| オフライン自己検証 | `node samples/quickstart/run.mjs --check` | ゴールデン JSON との照合 |
| スイート検証 | `pnpm run check` | レジストリ上のメンバー版確認 |

## 設定

スイート固有の設定キーはありません。詳細は [docs/configuration.md](docs/configuration.md) を参照してください。

```yaml
- insert:
    - id: dsh-legal-intake
      name: dsh-legal-intake
    - id: dsh-legal-clause
      name: dsh-legal-clause
```

## セキュリティ境界・権限・既知の制限

- **書き込みゼロ・通信ゼロ**：業務ファイルへの書き込みや契約本文の読み込みは行いません。
- **範囲**：一括導入とバージョン固定専用です。単体のみ必要な場合は直接メンバーを導入してください。

## 互換性

- **DeepSeek Harness**：`>=0.4.0-rc.1 <0.5.0-0`（`0.4.1-alpha.1` PTC デフォルトモード対応）
- **Node.js**：`^24.22.3 || >=26.13.1`（純粋 ESM、ビルド不要）
- **固定依存**：`dsh-legal-intake@0.2.2`、`dsh-legal-clause@0.2.3`

## 拡張と応用

`node samples/quickstart/run.mjs --json` で機械可読な解決レポートを出力でき、`node scripts/acceptance.mjs` で `ACCEPTANCE.csv` の全項目を再現できます。

## FAQ

- **なぜ `dsh-contract-suite` というツールが表示されないのですか？**
  インストール専用バンドルであり、実際のツールは 2 つのメンバープラグインが提供します。
- **メンバーの一方だけ個別に更新してもよいですか？**
  非推奨です。`E_SUITE_VERSION_MISMATCH` になるためスイート全体の更新をお待ちください。
- **スイートを削除するとメンバーも削除されますか？**
  いいえ、メンバーは独立して残ります。

## エコシステムと相互運用

`dsh-legal-intake` と `dsh-legal-clause` を束ね、`dsh-contract-renewal` や `dsh-docx-redline` と連携します。全 99 プラグインは [docs/family.md](docs/family.md) をご覧ください。

## 開発とライセンス

- ローカル検証：`pnpm test`、`pnpm run quickstart`、`pnpm run gate`、`pnpm run check:readmes`
- ライセンス：Apache-2.0（[LICENSE](LICENSE)）
