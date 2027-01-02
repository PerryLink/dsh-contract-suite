# dsh-contract-suite

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Suite de operaciones de contratos de solo instalación para DeepSeek Harness: instala versiones fijadas de `dsh-legal-intake` y `dsh-legal-clause` en un solo comando con comprobación sin conexión de resolución de miembros.**

![dsh-contract-suite installed plugin card in DeepSeek Harness Web UI](docs/assets/dsh-contract-suite-plugins-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` (compatible con PTC `0.4.1-alpha.1`) · Node `^24.22.3 || >=26.13.1` · Apache-2.0
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Descargas acumuladas en npm: **4,651** (2026-10-31 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-10-31:2026-12-21/dsh-contract-suite); conteo bruto de npm incl. CI/espejos/bots)
<!-- /automd:npm-downloads -->

## Descripción general

`dsh-contract-suite` es un **paquete de solo instalación** que instala y fija `dsh-legal-intake` (`0.2.2`) y `dsh-legal-clause` (`0.2.3`) en un único perfil de DeepSeek Harness. La suite en sí no registra herramientas, no lee contratos de clientes, no realiza llamadas de red e incluye una autocomprobación sin conexión que confirma `2/2 resolved` entre `cordis.patch.yml` y `package.json#dependencies`.

## Inicio rápido

1. Instala la suite:

```sh
dsh plugin --profile <profile> add dsh-contract-suite
```

2. Verifica el registro en el perfil y ejecuta la autocomprobación sin conexión:

```sh
dsh --profile <profile> --dump-config | grep dsh-contract-suite
# Windows PowerShell
dsh --profile <profile> --dump-config | Select-String dsh-contract-suite
node samples/quickstart/run.mjs
```

3. Verifica en el chat:

```text
Install the contract operations suite (intake and clause review), verify both member packages resolve, and list their pinned versions.
```

![dsh-contract-suite quickstart output](docs/assets/quickstart.png)

Para desinstalarla, ejecuta `dsh plugin --profile <profile> remove dsh-contract-suite` (elimina solo la fila de la suite; los paquetes miembros permanecen instalados de forma independiente).

## Capacidades principales

- **Paquete en un comando**: Instala juntos `dsh-legal-intake` y `dsh-legal-clause` sin tener que gestionar nombres de paquetes ni versiones por separado.
- **Fijación exacta de versiones**: Fija las versiones de los miembros en `package.json#dependencies` y detecta desvíos con `E_SUITE_VERSION_MISMATCH`.
- **Conciliación bidireccional de parches**: Contrasta `cordis.patch.yml` frente a `dependencies` y devuelve `E_SUITE_PATCH_MISMATCH` ante filas faltantes, sobrantes o discordantes.
- **Superficie cero de herramientas y comprobación sin conexión**: No añade herramientas, comandos ni rutas HTTP; `samples/quickstart/run.mjs` inspecciona solo tres archivos locales sin escrituras ni llamadas de red.

## Cómo funciona

![dsh-contract-suite reconciliation diagram](docs/assets/dsh-contract-suite-flow-v5-light.svg)

Al instalarse, el host aplica `cordis.patch.yml` para insertar ambas filas de complementos miembros en el perfil de destino. La autocomprobación sin conexión concilia el manifiesto de parche, las `dependencies` fijadas y las versiones resueltas para verificar `2/2 resolved`.

## Comandos, herramientas e interfaz

Esta suite no expone herramientas de ejecución propias; las herramientas de recepción de contratos y revisión de cláusulas las proporcionan los complementos miembros:

| Miembro / Script | Versión fijada / Comando | Propósito |
|---|---|---|
| `dsh-legal-intake` | `0.2.2` | Complemento miembro de recepción y clasificación de solicitudes de contratos |
| `dsh-legal-clause` | `0.2.3` | Complemento miembro de revisión de cláusulas y manuales de contratos |
| Autocomprobación sin conexión | `node samples/quickstart/run.mjs --check` | Verifica filas de miembros y versiones fijadas frente al JSON dorado |
| Comprobación de suite | `pnpm run check` | Ejecuta las pruebas y compuertas de la suite |

## Configuración

La suite no define ningún esquema `Config` ni claves en tiempo de ejecución; configura cada complemento miembro según el README de su propio repositorio. Consulta [docs/configuration.md](docs/configuration.md) para ver el manifiesto de parche y los códigos de error.

```yaml
- insert:
    - id: dsh-legal-intake
      name: dsh-legal-intake
    - id: dsh-legal-clause
      name: dsh-legal-clause
```

## Límites de seguridad, permisos y limitaciones conocidas

- **Cero escrituras y cero red**: La instalación y las comprobaciones sin conexión no escriben archivos, no leen contratos de clientes ni realizan llamadas de red o a modelos.
- **Alcance**: Solo empaquetado y fijación de versiones; no realiza OCR ni integraciones CLM o de firma electrónica. Si solo necesitas un complemento miembro, instálalo directamente.

## Compatibilidad

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (compatible con PTC `0.4.1-alpha.1`)
- **Node.js**: `^24.22.3 || >=26.13.1` (ESM puro, sin paso de compilación)
- **Dependencias fijadas**: `dsh-legal-intake@0.2.2`, `dsh-legal-clause@0.2.3`

## Extensiones y uso avanzado

Ejecuta `node samples/quickstart/run.mjs --json` para obtener una salida legible por máquina de la resolución de miembros, o ejecuta `node scripts/acceptance.mjs` para reproducir las comprobaciones públicas registradas en `ACCEPTANCE.csv`.

## Preguntas frecuentes

- **¿Por qué no aparecen herramientas llamadas `dsh-contract-suite` tras la instalación?**
  Es una suite de solo instalación sin superficie de herramientas; las herramientas en tiempo de ejecución provienen directamente de `dsh-legal-intake` y `dsh-legal-clause`.
- **¿Debo actualizar un complemento miembro por separado?**
  No. Actualizar un miembro de forma independiente dispara `E_SUITE_VERSION_MISMATCH`; espera una nueva versión de la suite para actualizar ambas versiones fijadas juntas.
- **¿Desinstalar `dsh-contract-suite` elimina los dos complementos miembros?**
  No. Los complementos miembros siguen siendo independientes y pueden desinstalarse por separado si lo deseas.

## Ecosistema e interoperabilidad

Empaqueta `dsh-legal-intake` y `dsh-legal-clause`, y se combina con `dsh-contract-renewal` y `dsh-docx-redline` para operaciones de contratos. Consulta el catálogo completo de 99 complementos en [docs/family.md](docs/family.md).

## Desarrollo y licencia

- Verificación local: `pnpm run check` (`node scripts/check.mjs`) y `pnpm test`
- Licencia: Apache-2.0 (consulta [LICENSE](LICENSE))

<!-- automd:footer -->
© PerryLink · Apache-2.0 · [GitHub](https://github.com/PerryLink/dsh-contract-suite)
<!-- /automd:footer -->
