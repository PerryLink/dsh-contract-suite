# dsh-contract-suite

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Suíte somente de instalação para operações de contratos no DeepSeek Harness: instala versões fixadas de `dsh-legal-intake` e `dsh-legal-clause` em um único comando com verificação offline de resolução dos membros.**

![dsh-contract-suite installed plugin card in DeepSeek Harness Web UI](docs/assets/dsh-contract-suite-plugins-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` (compatível com PTC `0.4.1-alpha.1`) · Node `^24.22.3 || >=26.13.1` · Apache-2.0
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Downloads acumulados no npm: **4,651** (2026-10-31 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-10-31:2026-12-21/dsh-contract-suite); contagem bruta do npm incl. CI/espelhos/bots)
<!-- /automd:npm-downloads -->

## Visão geral

`dsh-contract-suite` é um **pacote somente de instalação** que instala e fixa `dsh-legal-intake` (`0.2.2`) e `dsh-legal-clause` (`0.2.3`) em um único perfil do DeepSeek Harness. A suíte em si registra zero ferramentas, não lê contratos de clientes, não faz chamadas de rede e traz uma autoverificação offline confirmando `2/2 resolved` entre `cordis.patch.yml` e `package.json#dependencies`.

## Início rápido

1. Instale a suíte:

```sh
dsh plugin --profile <profile> add dsh-contract-suite
```

2. Verifique o registro no perfil e execute a autoverificação offline:

```sh
dsh --profile <profile> --dump-config | grep dsh-contract-suite
# Windows PowerShell
dsh --profile <profile> --dump-config | Select-String dsh-contract-suite
node samples/quickstart/run.mjs
```

3. Verifique no chat:

```text
Install the contract operations suite (intake and clause review), verify both member packages resolve, and list their pinned versions.
```

![dsh-contract-suite quickstart output](docs/assets/quickstart.png)

Para desinstalar, execute `dsh plugin --profile <profile> remove dsh-contract-suite` (remove apenas a linha da suíte; os pacotes membros permanecem instalados de forma independente).

## Recursos principais

- **Pacote em um comando**: Instala `dsh-legal-intake` e `dsh-legal-clause` juntos sem precisar rastrear nomes de pacotes e versões separadamente.
- **Fixação exata de versão**: Fixa as versões dos membros em `package.json#dependencies` e sinaliza desvios com `E_SUITE_VERSION_MISMATCH`.
- **Reconciliação bidirecional de patches**: Cruza `cordis.patch.yml` com `dependencies` e gera `E_SUITE_PATCH_MISMATCH` em linhas ausentes, extras ou divergentes.
- **Superfície zero de ferramentas e checagem offline**: Não adiciona ferramentas, comandos ou rotas HTTP; `samples/quickstart/run.mjs` inspeciona apenas três arquivos locais com zero gravações e zero chamadas de rede.

## Como funciona

![dsh-contract-suite reconciliation diagram](docs/assets/dsh-contract-suite-flow-v5-light.svg)

Ao instalar, o host aplica `cordis.patch.yml` para inserir ambas as linhas de plugins membros no perfil alvo. A autoverificação offline reconcilia o manifesto de patch, as `dependencies` fixadas e as versões resolvidas para confirmar `2/2 resolved`.

## Comandos, ferramentas e interface

Esta suíte não expõe ferramentas de runtime próprias; as ferramentas de triagem de contratos e revisão de cláusulas vêm dos plugins membros:

| Membro / Script | Versão fixada / Comando | Finalidade |
|---|---|---|
| `dsh-legal-intake` | `0.2.2` | Plugin membro de triagem e recepção de demandas contratuais |
| `dsh-legal-clause` | `0.2.3` | Plugin membro de revisão de cláusulas e playbook contratual |
| Autoverificação offline | `node samples/quickstart/run.mjs --check` | Verifica linhas dos membros e versões fixadas contra o JSON padrão |
| Checagem da suíte | `pnpm run check` | Executa testes e gates da suíte |

## Configuração

A suíte não define esquema `Config` nem chaves de runtime; configure cada plugin membro conforme o README do seu respectivo repositório. Veja [docs/configuration.md](docs/configuration.md) para o manifesto de patch e códigos de erro.

```yaml
- insert:
    - id: dsh-legal-intake
      name: dsh-legal-intake
    - id: dsh-legal-clause
      name: dsh-legal-clause
```

## Limites de segurança, permissões e limitações conhecidas

- **Zero gravações e zero rede**: A instalação e as verificações offline não gravam arquivos, não leem contratos de clientes e não fazem chamadas de rede ou a modelos.
- **Escopo**: Apenas empacotamento e fixação de versão; não realiza OCR nem integrações com CLM ou assinatura eletrônica. Se precisar apenas de um membro, instale-o diretamente.

## Compatibilidade

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (compatível com PTC `0.4.1-alpha.1`)
- **Node.js**: `^24.22.3 || >=26.13.1` (ESM puro, sem etapa de build)
- **Dependências fixadas**: `dsh-legal-intake@0.2.2`, `dsh-legal-clause@0.2.3`

## Extensões e uso avançado

Execute `node samples/quickstart/run.mjs --json` para saída legível por máquina da resolução dos membros, ou execute `node scripts/acceptance.mjs` para reproduzir as verificações públicas registradas em `ACCEPTANCE.csv`.

## Perguntas frequentes

- **Por que não há ferramentas chamadas `dsh-contract-suite` após a instalação?**
  Esta é uma suíte somente de instalação com superfície zero de ferramentas; as ferramentas de execução vêm diretamente de `dsh-legal-intake` e `dsh-legal-clause`.
- **Devo atualizar um plugin membro de forma independente?**
  Não. Atualizar um membro separadamente dispara `E_SUITE_VERSION_MISMATCH`; aguarde uma nova versão da suíte para avançar ambas as versões fixadas juntas.
- **Desinstalar `dsh-contract-suite` remove os dois plugins membros?**
  Não. Os plugins membros permanecem independentes e podem ser removidos individualmente se desejado.

## Ecossistema e interoperabilidade

Agrupa `dsh-legal-intake` e `dsh-legal-clause`, combinando-se com `dsh-contract-renewal` e `dsh-docx-redline` para operações contratuais. Veja o catálogo completo de 99 plugins em [docs/family.md](docs/family.md).

## Desenvolvimento e licença

- Verificação local: `pnpm run check` (`node scripts/check.mjs`) e `pnpm test`
- Licença: Apache-2.0 (veja [LICENSE](LICENSE))

<!-- automd:footer -->
© PerryLink · Apache-2.0 · [GitHub](https://github.com/PerryLink/dsh-contract-suite)
<!-- /automd:footer -->
