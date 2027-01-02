# dsh-contract-suite

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**DeepSeek Harness용 설치 전용 계약 법무 스위트: 한 번의 명령으로 `dsh-legal-intake`와 `dsh-legal-clause`의 고정 버전을 함께 설치하고 오프라인 구성 정합성을 점검합니다.**

![dsh-contract-suite 플러그인 카드](docs/assets/dsh-contract-suite-plugins-card-2026-12-13.png)

DSH `>=0.4.0-rc.1 <0.5.0-0` (`0.4.1-alpha.1` PTC 기본 모드 지원) · Node `^24.22.3 || >=26.13.1` · Apache-2.0

## 개요

`dsh-contract-suite`는 **install-only 번들**로, 단일 DeepSeek Harness 프로필에 `dsh-legal-intake`(`0.2.2`)와 `dsh-legal-clause`(`0.2.3`)를 고정 버전으로 설치합니다. 스위트 자체는 도구를 등록하지 않으며 계약서를 읽거나 네트워크·모델 호출을 수행하지 않습니다.

## 빠른 시작

1. 스위트를 설치합니다:

```sh
dsh plugin --profile <profile> add dsh-contract-suite
```

2. 오프라인 자체 점검을 실행합니다:

```sh
node samples/quickstart/run.mjs
```

> **참고**: 스위트 자체는 도구를 등록하지 않으며, 스위트를 제거해도 두 멤버 플러그인은 독립적으로 유지됩니다.

![dsh-contract-suite 빠른 시작 출력](docs/assets/quickstart.png)

제거: `dsh plugin --profile <profile> remove dsh-contract-suite`.

## 핵심 기능

- **원커맨드 번들**: `dsh-legal-intake`와 `dsh-legal-clause`를 한 번에 설치합니다.
- **정확한 버전 고정**: `package.json#dependencies`에 고정하고 버전 불일치 시 `E_SUITE_VERSION_MISMATCH`를 보고합니다.
- **양방향 패치 대조**: `cordis.patch.yml`과 `dependencies` 불일치 시 `E_SUITE_PATCH_MISMATCH`를 반환합니다.
- **제로 도구 표면 및 오프라인 점검**: 쓰기·네트워크 없이 `2/2 resolved`를 검증합니다.

## 작동 방식

![dsh-contract-suite 대조 흐름도](docs/assets/dsh-contract-suite-flow-v5-light.svg)

설치 시 `cordis.patch.yml`이 두 멤버 행을 프로필에 추가하며, 오프라인 자체 점검이 패치 매니페스트·고정 의존성·실제 해석 버전을 대조해 `2/2 resolved`를 확인합니다.

## 명령, 도구 및 UI

스위트 자체 런타임 도구는 없으며 실제 도구는 멤버 플러그인이 제공합니다:

| 멤버 / 스크립트 | 고정 버전 / 명령 | 용도 |
|---|---|---|
| `dsh-legal-intake` | `0.2.2` | 법무 요청 접수 및 분류 멤버 |
| `dsh-legal-clause` | `0.2.3` | 계약 조항 트리 및 Playbook 점검 멤버 |
| 오프라인 자체 점검 | `node samples/quickstart/run.mjs --check` | 골든 JSON 대비 멤버 해석 검증 |
| 스위트 확인 | `pnpm run check` | 멤버 배포 버전 확인 |

## 구성

스위트 자체 설정 키는 없으며 각 멤버 플러그인의 README를 따릅니다. 자세한 내용은 [docs/configuration.md](docs/configuration.md)를 참고하세요.

```yaml
- insert:
    - id: dsh-legal-intake
      name: dsh-legal-intake
    - id: dsh-legal-clause
      name: dsh-legal-clause
```

## 보안 경계, 권한 및 알려진 제한 사항

- **제로 쓰기 및 제로 네트워크**: 업무 파일 작성, 계약서 열람, 네트워크·모델 호출을 수행하지 않습니다.
- **범위**: 번들링 및 버전 고정 전용입니다. 하나만 필요하면 해당 멤버를 직접 설치하세요.

## 호환성

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (`0.4.1-alpha.1` PTC 기본 모드 지원)
- **Node.js**: `^24.22.3 || >=26.13.1` (순수 ESM, 빌드 불필요)
- **고정 의존성**: `dsh-legal-intake@0.2.2`, `dsh-legal-clause@0.2.3`

## 확장 및 고급 사용

`node samples/quickstart/run.mjs --json`으로 기계 판독용 결과를 얻거나 `node scripts/acceptance.mjs`로 `ACCEPTANCE.csv` 항목을 재현할 수 있습니다.

## FAQ

- **설치 후 `dsh-contract-suite`라는 도구가 보이지 않는 이유는?**
  설치 전용 스위트이며 실제 도구는 `dsh-legal-intake`와 `dsh-legal-clause`가 제공합니다.
- **멤버 하나만 따로 업그레이드해도 되나요?**
  권장하지 않습니다. `E_SUITE_VERSION_MISMATCH`가 발생하므로 새 스위트 릴리스를 기다려 함께 업그레이드하세요.
- **스위트를 제거하면 멤버 두 개도 삭제되나요?**
  아니요. 멤버는 독립적으로 유지됩니다.

## 생태계 및 상호운용성

`dsh-legal-intake`와 `dsh-legal-clause`를 묶고 `dsh-contract-renewal`, `dsh-docx-redline`과 연계됩니다. 전체 99개 플러그인은 [docs/family.md](docs/family.md)에서 확인하세요.

## 개발 및 라이선스

- 로컬 검증: `pnpm test`, `pnpm run quickstart`, `pnpm run gate`, `pnpm run check:readmes`
- 라이선스: Apache-2.0 ([LICENSE](LICENSE))
