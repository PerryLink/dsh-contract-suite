# dsh-contract-suite 装配、成员版本与错误码参考

本文档汇总 `dsh-contract-suite`（install-only 套件）的 Cordis 装配清单、成员精确版本锁定与离线自检错误码。

## 1. Cordis 装配清单（`cordis.patch.yml`）

本套件不提供运行时 Config 键或工具面，仅向指定 profile 精确插入两个成员插件行：

```yaml
- insert:
    - id: dsh-legal-intake
      name: dsh-legal-intake
    - id: dsh-legal-clause
      name: dsh-legal-clause
```

## 2. 成员精确版本锁定（`package.json#dependencies`）

| 成员包 | 锁定版本 | 职责 |
|---|---|---|
| `dsh-legal-intake` | `0.2.2` | 合同法务需求收件与分派 |
| `dsh-legal-clause` | `0.2.3` | 合同条款与 playbook 审查 |

成员各自的配置与工具参数请分别查阅其仓库 README；本套件不会改写或覆盖成员配置。

## 3. 离线自检与错误码

执行 `node samples/quickstart/run.mjs`（或 `--json` / `--check`）可离线核对 `cordis.patch.yml`、`package.json` 与合成 `samples/quickstart/input/profile.json`：

| 错误码 | 触发条件 |
|---|---|
| `E_SUITE_PATCH_MISMATCH` | `cordis.patch.yml` 成员行与 `dependencies` 不一致（少行、多行、重复 id 或 `id != name`） |
| `E_SUITE_VERSION_MISMATCH` | `node_modules` 中成员版本偏离套件精确锁定版本 |
| `E_SUITE_MANIFEST_MISSING` | 清单文件或样例文件缺失、JSON 解析失败 |
