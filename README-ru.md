# dsh-contract-suite

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Установочный комплект договорных плагинов для DeepSeek Harness: одной командой устанавливает закреплённые версии `dsh-legal-intake` и `dsh-legal-clause` с автономной самопроверкой.**

![Карточка плагина dsh-contract-suite](docs/assets/dsh-contract-suite-plugins-card-2026-12-13.png)

DSH `>=0.4.0-rc.1 <0.5.0-0` (совместимо с PTC `0.4.1-alpha.1`) · Node `^24.22.3 || >=26.13.1` · Apache-2.0

## Обзор

`dsh-contract-suite` — **install-only комплект**, который устанавливает и фиксирует `dsh-legal-intake` (`0.2.2`) и `dsh-legal-clause` (`0.2.3`) в одном профиле DeepSeek Harness. Сам комплект не регистрирует инструментов, не читает договоры, не обращается к сети или моделям и выполняет автономную проверку `2/2 resolved`.

## Быстрый старт

1. Установите комплект:

```sh
dsh plugin --profile <profile> add dsh-contract-suite
```

2. Выполните автономную самопроверку:

```sh
node samples/quickstart/run.mjs
```

> **Примечание**: Комплект не регистрирует собственных инструментов; его удаление не удаляет два входящих плагина.

![Результат быстрого старта dsh-contract-suite](docs/assets/quickstart.png)

Удаление: `dsh plugin --profile <profile> remove dsh-contract-suite`.

## Основные возможности

- **Установка одной командой**: Совместная установка `dsh-legal-intake` и `dsh-legal-clause`.
- **Точная фиксация версий**: При расхождении версий выдаёт `E_SUITE_VERSION_MISMATCH`.
- **Двусторонняя сверка патча**: Сверяет `cordis.patch.yml` с `dependencies` (`E_SUITE_PATCH_MISMATCH`).
- **Нулевая поверхность инструментов и офлайн-проверка**: Читает только 3 локальных файла без записи и сети.

## Как это работает

![Схема сверки dsh-contract-suite](docs/assets/dsh-contract-suite-flow-v5-light.svg)

Хост применяет `cordis.patch.yml`, добавляя оба плагина в профиль, а скрипт самопроверки сверяет патч, зависимости и разрешённые версии (`2/2 resolved`).

## Команды, инструменты и интерфейс

Собственных инструментов времени выполнения нет; инструменты предоставляют плагины-участники:

| Участник / Скрипт | Версия / Команда | Назначение |
|---|---|---|
| `dsh-legal-intake` | `0.2.2` | Приём и классификация юридических запросов |
| `dsh-legal-clause` | `0.2.3` | Дерево пунктов и проверка по Playbook |
| Автономная проверка | `node samples/quickstart/run.mjs --check` | Сверка с эталонным JSON |
| Проверка комплекта | `pnpm run check` | Проверка опубликованных версий участников |

## Конфигурация

Собственных ключей конфигурации нет. Подробности и коды ошибок в [docs/configuration.md](docs/configuration.md).

```yaml
- insert:
    - id: dsh-legal-intake
      name: dsh-legal-intake
    - id: dsh-legal-clause
      name: dsh-legal-clause
```

## Границы безопасности, права и известные ограничения

- **Без записи и без сети**: Не читает договоры клиентов и не обращается к моделям.
- **Границы**: Только сборка и фиксация версий; если нужен один плагин, установите его напрямую.

## Совместимость

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (совместимо с PTC `0.4.1-alpha.1`)
- **Node.js**: `^24.22.3 || >=26.13.1` (чистый ESM, без сборки)
- **Закреплённые зависимости**: `dsh-legal-intake@0.2.2`, `dsh-legal-clause@0.2.3`

## Расширения и продвинутое использование

Запустите `node samples/quickstart/run.mjs --json` для машиночитаемого отчёта или `node scripts/acceptance.mjs` для воспроизведения `ACCEPTANCE.csv`.

## Часто задаваемые вопросы

- **Почему после установки нет инструментов с именем `dsh-contract-suite`?**
  Это установочный комплект; инструменты предоставляют `dsh-legal-intake` и `dsh-legal-clause`.
- **Можно ли обновить один плагин-участник отдельно?**
  Не рекомендуется (`E_SUITE_VERSION_MISMATCH`); дождитесь новой версии комплекта.
- **Удаление комплекта удаляет оба плагина?**
  Нет, они остаются независимыми.

## Экосистема и совместимость

Объединяет `dsh-legal-intake` и `dsh-legal-clause`, дополняя `dsh-contract-renewal` и `dsh-docx-redline`. Полный каталог: [docs/family.md](docs/family.md).

## Разработка и лицензия

- Локальная проверка: `pnpm test`, `pnpm run quickstart`, `pnpm run gate`, `pnpm run check:readmes`
- Лицензия: Apache-2.0 ([LICENSE](LICENSE))
