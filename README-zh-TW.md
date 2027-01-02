# dsh-contract-suite

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**面向 DeepSeek Harness 的純安裝型合約法務兩件套：一條指令同時裝齊 `dsh-legal-intake` 與 `dsh-legal-clause` 並鎖定精確成員版本，附帶離線成員解析自檢。**

![dsh-contract-suite 外掛詳情頁截圖](docs/assets/dsh-contract-suite-plugins-card-2026-12-13.png)

DSH `>=0.4.0-rc.1 <0.5.0-0`（相容 `0.4.1-alpha.1` PTC 預設模式） · Node `^24.22.3 || >=26.13.1` · Apache-2.0

## 簡介

`dsh-contract-suite` 是一個 **install-only 套件（bundle）**：套件本身不註冊工具、不讀合約、不聯網、不呼叫模型，專責將合約需求收件外掛（`dsh-legal-intake` `0.2.2`）與條款/Playbook 審查外掛（`dsh-legal-clause` `0.2.3`）一次性裝配進同一個 DeepSeek Harness profile，並在離線自檢中雙向核對成員行與版本鎖定（`2/2 resolved`）。

## 快速上手

1. 安裝套件：

```sh
dsh plugin --profile <profile> add dsh-contract-suite
```

2. 執行離線成員解析自檢：

```sh
node samples/quickstart/run.mjs
```

> **套件機制提示**：本包為純安裝型 bundle，自身不註冊工具；卸載套件僅移除套件行，2 個成員外掛仍會保留，需按需個別卸載。

![dsh-contract-suite 快速上手輸出](docs/assets/quickstart.png)

卸載指令：`dsh plugin --profile <profile> remove dsh-contract-suite`。

## 核心能力

- **一鍵裝齊兩件套**：單條指令同時裝配 `dsh-legal-intake` 與 `dsh-legal-clause`。
- **精確版本共鎖**：在 `package.json#dependencies` 鎖定成員版本，版本漂移即報 `E_SUITE_VERSION_MISMATCH`。
- **成員行雙向對帳**：核對 `cordis.patch.yml` 與 `dependencies` 一致性，不符即報 `E_SUITE_PATCH_MISMATCH`。
- **零工具面與離線自檢**：`samples/quickstart/run.mjs` 僅唯讀 3 個本地檔案完成 `2/2 resolved` 核驗。

## 工作原理

![dsh-contract-suite 裝配與對帳流程圖](docs/assets/dsh-contract-suite-flow-v5-light.svg)

安裝時宿主讀取 `cordis.patch.yml` 將兩個成員外掛寫入目標 profile；離線自檢逐項對帳 `cordis.patch.yml`、`package.json#dependencies` 與解析結果，完全一致即輸出 `2/2 resolved`。

## 命令、工具與介面

本套件無執行期工具面，實際工具由兩個成員外掛提供：

| 成員 / 腳本 | 版本 / 指令 | 用途 |
|---|---|---|
| `dsh-legal-intake` | `0.2.2` | 合約需求收件與分派成員包 |
| `dsh-legal-clause` | `0.2.3` | 合約條款與 Playbook 審查成員包 |
| 離線自檢腳本 | `node samples/quickstart/run.mjs --check` | 核對成員行與版本鎖定並比對金標 JSON |
| 綜合校驗腳本 | `pnpm run check` | 執行套件成員版本檢查 |

## 配置

套件本身無 Config schema 或執行期鍵；成員外掛配置請查閱其獨立倉庫。完整清單與錯誤碼見 [docs/configuration.md](docs/configuration.md)。

```yaml
- insert:
    - id: dsh-legal-intake
      name: dsh-legal-intake
    - id: dsh-legal-clause
      name: dsh-legal-clause
```

## 安全邊界、權限與已知限制

- **零寫入與零聯網**：不寫業務檔案、不讀取客戶合約、不連線、不呼叫模型。
- **能力邊界**：僅負責裝配與版本共鎖，不審合約亦不提供 OCR / CLM / 電子簽對接。

## 相容性

- **DeepSeek Harness**：`>=0.4.0-rc.1 <0.5.0-0`（相容 `0.4.1-alpha.1` PTC 預設模式）
- **Node.js**：`^24.22.3 || >=26.13.1`（純 ESM，無建置步驟）
- **成員依賴**：`dsh-legal-intake@0.2.2`、`dsh-legal-clause@0.2.3`

## 擴充與進階

可執行 `node samples/quickstart/run.mjs --json` 產生機器可讀報告，或透過 `node scripts/acceptance.mjs` 重現 `ACCEPTANCE.csv` 全部公開驗收項。

## FAQ

- **為什麼安裝後沒有名為 `dsh-contract-suite` 的工具？**
  本包為 install-only 套件，實際工具由 `dsh-legal-intake` 與 `dsh-legal-clause` 提供。
- **可以單獨升級某個成員包嗎？**
  不建議，會觸發 `E_SUITE_VERSION_MISMATCH`，請隨套件新版本整體升級。
- **卸載套件會刪掉兩個成員包嗎？**
  不會，成員包保持獨立安裝。

## 生態與互操作

整合 `dsh-legal-intake` 與 `dsh-legal-clause`，並可搭配 `dsh-contract-renewal` 與 `dsh-docx-redline`。完整清單見 [docs/family.md](docs/family.md)。

## 開發與授權

- 本地驗證：`pnpm test`、`pnpm run quickstart`、`pnpm run gate`、`pnpm run check:readmes`
- 授權：Apache-2.0（見 [LICENSE](LICENSE)）
