# dsh-contract-suite

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**面向 DeepSeek Harness 的纯安装型合同法务两件套：一条命令同时装齐 `dsh-legal-intake` 与 `dsh-legal-clause` 并锁定精确成员版本，附带离线成员解析自检。**

![dsh-contract-suite 在 DeepSeek Harness Web UI 中的真实插件详情页截图](docs/assets/dsh-contract-suite-plugins-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0`（兼容 `0.4.1-alpha.1` PTC 默认模式） · Node `^24.22.3 || >=26.13.1` · Apache-2.0
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**4,651**（2026-10-31 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-10-31:2026-12-21/dsh-contract-suite)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->


### 装完后第一句试试

> 帮我装好合同法务两件套（合同录入、条款审查），确认两个成员包都能解析，并列出各自版本。

## 简介

- **它是什么**：`dsh-contract-suite`（当前版本 `0.1.17`）是一个 **install-only 套件（bundle）**，通过 `package.json#dependencies` 精确锁定合同需求收件插件（`dsh-legal-intake` `0.2.2`）与条款/playbook 审查插件（`dsh-legal-clause` `0.2.3`），并由 `cordis.patch.yml` 一次性将两行成员写入目标 DeepSeek Harness profile。套件本身不注册工具、不读合同、不联网、不调用模型。
- **适合**：需要一条命令统一装齐合同录入与条款审查两件套、保持成员版本共锁并支持离线自检的法务与合规团队。
- **不适合**：只需要单个插件且希望独立升级版本，或期望套件本身直接注册审合同工具、OCR 或外部 CLM 接口的场景。

## 快速上手

1. 安装套件：

```sh
dsh plugin --profile <profile> add dsh-contract-suite
```

2. 验证套件挂载并运行离线成员解析自检：

```sh
# macOS / Linux
dsh --profile <profile> --dump-config | grep dsh-contract-suite
# Windows PowerShell
dsh --profile <profile> --dump-config | Select-String dsh-contract-suite

node samples/quickstart/run.mjs
```

> **套件机制提示**：本包为纯安装型 bundle，**自身不注册任何工具**（合同录入与条款审查工具由 2 个成员插件提供）；卸载套件仅移除套件行，**2 个成员插件仍会保留**，需按需单独卸载。
> **离线自检示例（输入 / 输出）**：示例输入为本地合成 `samples/quickstart/input/profile.json`、本包 `package.json` 与 `cordis.patch.yml`；输出为与金标 `samples/quickstart/expected/result.json` 一致的 2/2 成员解析结果（支持 `--json` 与 `--check`）。

3. 在对话中发送验证提示词：

```text
帮我装好合同法务两件套（合同录入、条款审查），确认两个成员包都能解析，并列出各自版本。
```

![dsh-contract-suite 快速上手输出](docs/assets/quickstart.png)

卸载请执行 `dsh plugin --profile <profile> remove dsh-contract-suite`（仅移除套件行，成员包保持独立安装）。


### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。

## 核心能力

- **一键装齐合同法务两件套**：单条命令同时装配 `dsh-legal-intake` 与 `dsh-legal-clause`，无需逐个维护包名与版本。
- **精确版本共锁**：在 `package.json#dependencies` 精确锁定成员版本，若 `node_modules` 版本漂移即报 `E_SUITE_VERSION_MISMATCH`。
- **成员行双向对账**：严格核对 `cordis.patch.yml` 与 `dependencies` 一致性，少行、多行或名称不符即报 `E_SUITE_PATCH_MISMATCH`。
- **零工具面与离线自检**：不新增任何工具、命令或 HTTP 路由；`samples/quickstart/run.mjs` 仅只读 3 个本地文件即可完成 2/2 成员解析核验。

## 工作原理

![dsh-contract-suite 装配与对账流程图](docs/assets/dsh-contract-suite-flow-v5-light.svg)

安装套件时，宿主读取 `cordis.patch.yml` 将两个成员插件行写入目标 profile。离线自检脚本逐项对账装配面（`cordis.patch.yml`）、版本面（`package.json#dependencies`）与解析面（`node_modules` / manifest pin），三面完全一致即输出 `2/2 resolved`。

## 命令、工具与界面

本套件无运行时工具面，所有合同录入与条款审查工具均由成员包提供；套件提供以下本地脚本与成员清单：

| 成员 / 脚本 | 版本 / 命令 | 用途 |
|---|---|---|
| `dsh-legal-intake` | `0.2.2` | 合同需求收件与分派成员包 |
| `dsh-legal-clause` | `0.2.3` | 合同条款与 playbook 审查成员包 |
| 离线自检脚本 | `node samples/quickstart/run.mjs --check` | 核对成员行与版本锁定并比对金标 JSON |
| 综合校验脚本 | `pnpm run check` | 运行套件测试与门禁检查 |

## 配置

套件本身无 Config schema 或运行时可调键；成员插件的各自配置请查阅其独立仓库。完整装配清单与错误码见 [docs/configuration.md](docs/configuration.md)。

```yaml
- insert:
    - id: dsh-legal-intake
      name: dsh-legal-intake
    - id: dsh-legal-clause
      name: dsh-legal-clause
```

## 安全边界、权限与已知限制

- **权限声明（零工具面与纯离线自检）**：
  - 读：仅在离线自检时读取 `samples/quickstart/input/profile.json`（合成 profile dump）与本包 `cordis.patch.yml`、`package.json`；不读取任何客户合同或业务文件。
  - 写：无（套件本身不写入业务文件或修改磁盘数据）。
  - 联网：无（纯离线自检，不发起外部网络请求，也不调用大模型）。
  - 外部系统：无（不接入外部 API、CLM 或电子签系统；各成员插件按各自边界独立运行）。
- **能力边界**：套件仅负责装配与版本共锁，本身不审合同，也不提供 OCR、外部 CLM 或电子签对接；若只需其中一件，直接单独安装对应成员包更轻量。

## 兼容性

- **DeepSeek Harness**：`>=0.4.0-rc.1 <0.5.0-0`（兼容 `0.4.1-alpha.1` PTC 默认模式）
- **Node.js**：`^24.22.3 || >=26.13.1`（纯 ESM，无构建步骤）
- **成员依赖**：`dsh-legal-intake@0.2.2`、`dsh-legal-clause@0.2.3`

## 扩展与进阶

可使用 `node samples/quickstart/run.mjs --json` 生成机器可读的成员解析报告，或通过 `node scripts/acceptance.mjs` 复现 `ACCEPTANCE.csv` 中的全部公开验收项。

## FAQ

- **为什么安装后没有看到名为 `dsh-contract-suite` 的新工具？**
  本包是 install-only 套件，本身零工具面；实际工具由已自动装配的 `dsh-legal-intake` 与 `dsh-legal-clause` 提供。
- **可以单独升级某个成员包吗？**
  不建议。套件精确锁定了成员版本，单独升级会导致 `E_SUITE_VERSION_MISMATCH`；请等待套件发布新版本整体升级。
- **卸载 `dsh-contract-suite` 会删掉两个成员包吗？**
  不会。成员包保持独立，卸载套件仅移除套件行，如需移除成员请分别卸载。

## 生态与互操作

整合 `dsh-legal-intake` 与 `dsh-legal-clause`，并可与 `dsh-contract-renewal`、`dsh-docx-redline` 协同覆盖合同全生命周期。完整 99 个 PerryLink 插件目录见 [docs/family.md](docs/family.md)。

## 开发与许可证

- 本地验证：`pnpm run check`（`node scripts/check.mjs`）与 `pnpm test`
- 许可证：Apache-2.0（见 [LICENSE](LICENSE)）

<!-- automd:footer -->
© PerryLink · Apache-2.0 · [GitHub](https://github.com/PerryLink/dsh-contract-suite)
<!-- /automd:footer -->
