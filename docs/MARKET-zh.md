# 合同法务套件（dsh-contract-suite）

面向 DeepSeek Harness 的纯安装型合同法务两件套（install-only bundle）：一条命令同时装齐 `dsh-legal-intake` 与 `dsh-legal-clause` 并锁定精确成员版本，附带离线成员解析自检（`2/2 resolved`）。

## 适用场景

- 首次搭建合同收件、去重与条款 Playbook 审查环境
- 避免逐个安装成员插件导致的版本漂移（`E_SUITE_VERSION_MISMATCH`）或 patch 不一致（`E_SUITE_PATCH_MISMATCH`）

## 核心能力

- **一键装配两件套**：同时写入 `dsh-legal-intake`（`0.2.2`）与 `dsh-legal-clause`（`0.2.3`）成员行。
- **精确版本共锁与双向对账**：核对 `cordis.patch.yml`、`package.json#dependencies` 与实际解析版本。
- **零工具面、零写入、零联网**：套件本身不注册工具、不读合同、不调用模型；实际运行时工具由 2 个成员插件提供。

## 装完后第一句试试

> 帮我装好合同法务两件套（合同录入、条款审查），确认两个成员包都能解析，并列出各自版本。

## 边界说明

卸载套件仅移除套件行，2 个成员插件仍会保持独立安装，需按需单独卸载。
