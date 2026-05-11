# QA 리포트 — 2026-05-11

대상 Figma 프레임: `wI6pBhRdGbjZSzCaBXlQO1` / node `2:513`
대상 코드: `src/components/ui/` (19개 컴포넌트), `src/pages/Page.tsx`, `src/App.tsx`

---

## 0. Figma 비교 가능 여부 (중요)

> **이번 실행에서는 Figma MCP 도구(`get_design_context`, `get_screenshot`, `get_variable_defs`)에 접근할 수 없었습니다.**
> 따라서 7번(Figma 토큰 동기화)과 8번(Figma 디자인 일치) 항목은 **실제 Figma 데이터 대비 검증을 수행하지 못했습니다.**
> 아래 Figma 관련 분석은 (a) 컴포넌트 코드 내 주석에 기록된 Figma 노드/수치 의도, (b) `docs/design-tokens.md`(Figma 변수 ↔ CSS 토큰 1:1 매핑 문서), (c) `figma-code-connect.json` 매핑을 근거로 한 **간접 비교**입니다.
> 정확한 픽셀/색상/토큰 대조가 필요하면 Figma MCP 사용이 가능한 환경(메인 에이전트 또는 figma-implementer 에이전트)에서 재실행해야 합니다.

---

## 1. 전체 요약

| 항목                               | 결과                                                                                                                                                                                                   |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 컴포넌트 수                        | 19 (Banner, Button, Card, ChartElementRank, ChartElementTab, ChartElementThumb, ChartList, ChartTab, DisplayKeyword, Footer, Gnbmenu, Icon, LoginPanel, Logo, Navbar, SearchBar, Slider, Stepper, Tab) |
| 1️⃣ 빌드 (`npm run build`)          | ✅ 통과 (80 modules, 687ms, 에러 0)                                                                                                                                                                    |
| 2️⃣ 타입 검사 (`npm run typecheck`) | ✅ 통과 (tsc --noEmit, 에러 0)                                                                                                                                                                         |
| 3️⃣ 테스트 (`npm test`)             | ⚠️ 실행 불가 — `test` 스크립트 및 Vitest 의존성 없음                                                                                                                                                   |
| 4️⃣ 토큰 준수                       | ⚠️ 경미한 위반 다수 (하드코딩 px / 1건의 11px 폰트 / black-80 primitive 직참조)                                                                                                                        |
| 5️⃣ Story 파일 누락                 | ✅ 0개 누락 (19/19 존재)                                                                                                                                                                               |
| 6️⃣ Test 파일 누락                  | ✅ 0개 누락 (19/19 존재) — 단, 실행 가능한 러너 없음(3번 참조)                                                                                                                                         |
| 7️⃣ Figma 토큰 동기화               | ⛔ 미검증 (Figma MCP 불가)                                                                                                                                                                             |
| 8️⃣ Figma 디자인 일치               | ⛔ 미검증 (Figma MCP 불가)                                                                                                                                                                             |

종합 판정: **빌드/타입 안전성은 통과(릴리즈 차단 없음). 단, (1) 테스트 러너 부재, (2) Figma 실측 미수행, (3) 토큰 외 하드코딩 px 잔존이 후속 조치 필요 항목.**

---

## 2. 검사 상세

### 1️⃣ 빌드 검사 — ✅ 통과

```
> tsc -b && vite build
✓ 80 modules transformed.
dist/assets/index-DcOFs7tJ.css   17.16 kB
dist/assets/index-D3r1b4Rv.js   280.53 kB
✓ built in 687ms
```

에러/경고 없음.

### 2️⃣ 타입 검사 — ✅ 통과

`tsc --noEmit` exit 0. 타입 에러 없음.

### 3️⃣ 테스트 — ⚠️ 실행 불가 (인프라 이슈)

- `package.json`에 `test` 스크립트가 없음. `vitest`가 `devDependencies`에 없음.
- 19개 컴포넌트 모두 `*.test.tsx` 파일은 존재하나(`@storybook/test` import 기반), **실행할 러너가 설정되어 있지 않음.**
- 프로젝트 CLAUDE.md / 전역 규칙은 "테스트: Vitest + @storybook/test", "`npm test` — Vitest"를 명시하고 있어 **설정과 실제 상태가 불일치**.
- 영향: 회귀 검증 자동화 불가. 우선순위 높음(아래 §4 참조).

### 4️⃣ 디자인 토큰 준수 검사 — ⚠️ 경미한 위반

스캔 범위: `src/components/ui/**/*.tsx`(stories/test 제외), `src/pages/Page.tsx`, `src/App.tsx`.

**문제 없음으로 확인된 항목**

- 하드코딩된 hex 색상(`#rrggbb`): 코드 경로(주석 제외) **0건**.
- `rgb()/rgba()/hsl()` 리터럴: **0건** (`--shadow-*` 토큰 정의 내부의 `rgb(0 0 0 / …)`만 존재 — 토큰 정의이므로 정상).
- Tailwind 기본 컬러 클래스(`bg-red-500`, `text-gray-700` 등): **0건**.
- Tailwind 기본 사이즈 클래스(`text-sm`, `p-4`, `gap-2` 등): **0건** (이 프로젝트는 인라인 CSS-in-JS + CSS 변수 방식).
- `color: / backgroundColor: / borderColor:`에 토큰 아닌 리터럴 색상: **0건**.
- `fontSize:`에 토큰 아닌 숫자: **1건만**(아래).

**위반 / 개선 필요 (모두 인라인 px 리터럴 — 토큰 테이블에 없는 값을 토큰 없이 사용)**

| 파일                                                                                                                                                 | 줄            | 값                                                                                                                                 | 종류                     | 권장 조치                                                                                                                                                                                                                                   |
| ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/components/ui/Card/Card.tsx`                                                                                                                    | 404           | `fontSize: "11px"`                                                                                                                 | 폰트 크기 하드코딩       | `--font-size-*`에 11px 없음 → `--font-size-12`로 통일하거나, 디자이너 확인 후 `--font-size-11` 토큰 신설. 코드 주석에도 "11px 토큰 없음" 명시되어 있어 **기존에 인지된 부채**.                                                              |
| `src/components/ui/Card/Card.tsx`                                                                                                                    | 220, 246, 405 | `lineHeight: "18px"`                                                                                                               | 라인하이트 하드코딩      | `--line-height-18` 토큰이 **존재함** → `var(--line-height-18)`로 교체 가능 (실제 위반, 쉬운 수정).                                                                                                                                          |
| `src/components/ui/Banner/Banner.tsx`                                                                                                                | 189           | `lineHeight: "28px"`                                                                                                               | 라인하이트 하드코딩      | `--line-height-28` 토큰이 **존재함** → `var(--line-height-28)`로 교체 가능 (실제 위반, 쉬운 수정).                                                                                                                                          |
| `src/components/ui/Card/Card.tsx`                                                                                                                    | 344           | `gap: "6px"`                                                                                                                       | 스페이싱 하드코딩        | 토큰에 6px 없음 → `--spacing-xs`(8px) 또는 `--spacing-xxs`(4px) 중 디자인 의도에 맞게 선택. 주석엔 vertical 카드 radius가 "6px"로 적혀 있어 디자인 원본이 6px일 가능성 → 디자이너 확인 필요.                                                |
| `src/components/ui/Card/Card.tsx`                                                                                                                    | 448, 520      | `gap: "2px"`                                                                                                                       | 스페이싱 하드코딩        | 토큰에 2px 없음 → `--radius-xxs`(2px)는 있으나 spacing용 2px 토큰은 없음. `--spacing-xxs`(4px)로 통일 또는 디자이너 확인.                                                                                                                   |
| `src/components/ui/Card/Card.tsx`                                                                                                                    | 255, 256      | `right/bottom: "12px"`                                                                                                             | 위치 하드코딩            | `--spacing-sm`(12px)로 교체 가능 (실제 위반, 쉬운 수정).                                                                                                                                                                                    |
| `src/components/ui/Card/Card.tsx`                                                                                                                    | 233           | `height: "30px"` (dim bar)                                                                                                         | 고정 높이                | Figma 캡션 바 30px. 토큰 없음 → 디자인 의도상 고정값이면 상수로 분리하고 주석 유지 권장.                                                                                                                                                    |
| `src/components/ui/Card/Card.tsx`                                                                                                                    | 271–274       | `7px/11px/3px` (재생 삼각형)                                                                                                       | 도형 치수                | 순수 도형 그리기용 magic number. 토큰화 대상 아님(허용). 단 상수화 권장.                                                                                                                                                                    |
| `src/components/ui/DisplayKeyword/DisplayKeyword.tsx`                                                                                                | 107           | `gap: "1px"`                                                                                                                       | 스페이싱 하드코딩        | 1px 토큰 없음. 디바이더성 미세 간격 — 허용 범위지만 상수/주석 권장.                                                                                                                                                                         |
| 다수 컴포넌트 (Button, Banner, SearchBar, Footer, Navbar, Stepper, Tab, ChartTab, ChartList, ChartElementRank, ChartElementTab, Gnbmenu, Logo, Card) | —             | `width/height` 고정 px (예: Button height 52/40/24px, Banner 236×315/280×188, SearchBar 340×40, ChartTab 94px, ChartList 280px 등) | 컴포넌트 고정 치수       | **대부분 Figma 프레임 치수를 그대로 반영한 의도된 값**(코드 주석에 Figma 출처 명시). 디자인 시스템에 size 토큰이 없으므로 현 상태 허용. 다만 반복되는 280px(LoginPanel/ChartList/ChartElementTab/Banner) 등은 공통 상수로 추출하면 일관성↑. |
| `src/components/ui/Card/Card.tsx`                                                                                                                    | 214, 240      | `backgroundColor: "var(--primitive-black-80)"`                                                                                     | primitive 토큰 직접 참조 | 규칙상 semantic 토큰 사용 권장이나, "검정 80% 오버레이"에 대응하는 semantic surface 토큰이 없음 → `--surface-overlay` 류 신설 검토 또는 현 상태 허용.                                                                                       |
| `src/components/ui/Card/Card.tsx` 외                                                                                                                 | —             | `backdropFilter: "blur(2px)"`                                                                                                      | 효과 하드코딩            | blur 토큰 없음 — 디자인 시스템 범위 밖. 허용.                                                                                                                                                                                               |

요약: **치명적 토큰 위반은 없음**(hex/rgb/Tailwind 기본값 0건). 즉시 고칠 수 있는 "토큰 있는데 px로 쓴" 케이스는 `Card.tsx`의 `lineHeight: 18px`(→`--line-height-18`), `right/bottom: 12px`(→`--spacing-sm`), `Banner.tsx`의 `lineHeight: 28px`(→`--line-height-28`). 나머지는 디자이너 확인 또는 토큰 신설이 필요한 항목.

### 5️⃣ Story 파일 누락 — ✅ 0개 누락

19/19 컴포넌트가 `*.stories.tsx` 보유. 추가 점검:

- 전 파일 `satisfies Meta<...>` 사용 ✅
- 전 파일 `tags: ['autodocs']` 포함 ✅
- 전 파일 `parameters.design`(Figma URL) 연결됨 ✅
- 전 파일 최소 1개 `play:` 함수 포함 ✅ (Icon 8, Logo 6, Slider 6, SearchBar 5 등)

### 6️⃣ Test 파일 누락 — ✅ 0개 누락 (단, 실행 불가)

19/19 컴포넌트가 `*.test.tsx` 보유. `index.ts`도 19/19 존재. 컴포넌트당 4파일(`.tsx`/`.stories.tsx`/`.test.tsx`/`index.ts`) 규칙 충족. **단 §3 참고: 실행 러너 미설정.**

### 7️⃣ Figma 토큰 동기화 — ⛔ 미검증

`get_variable_defs` 호출 불가로 Figma 변수와 `src/tokens/*.css`(`colors.css`, `spacing.css`, `index.css`) 대조를 수행하지 못함.

- 현 토큰 파일 상태(정적 점검): `docs/design-tokens.md`의 매핑 테이블과 `colors.css`/`spacing.css` 내용이 일관됨(Primitive→Semantic `var()` 참조 구조 정상, Legacy alias 유지).
- 문서상 "코드 내 추가" 표기 토큰: `--radius-full`(9999px), `--font-weight-medium`(500). Figma에 동일 변수가 없을 수 있음 — 동기화 시 확인 필요.
- 후속 조치: Figma MCP 가능 환경에서 `get_variable_defs`(node 2:513 또는 라이브러리 파일) 실행 → (Figma에만 있음 / 코드에만 있음 / 값 불일치) 3분류 비교.

### 8️⃣ Figma 디자인 일치 — ⛔ 미검증

`get_design_context` / `get_screenshot` 호출 불가. Code Connect 매핑 보유 컴포넌트(아래)에 대한 픽셀/색상/스페이싱/라디우스/타이포 대조 미수행.

- `figma-code-connect.json` 매핑: `Navbar`(35:13955), `Gnbmenu`(31:26337), `DisplayKeyword`(2128:778), `Logo`(31:38488), `Button`(2119:10611). → 5개 컴포넌트.
- `*.figma.tsx` Code Connect 파일 보유: `Button/Button.figma.tsx`, `Logo/Logo.figma.tsx` (2개만). Navbar/Gnbmenu/DisplayKeyword는 매핑 JSON엔 있으나 `.figma.tsx` 파일이 없음 → Code Connect publish 불완전 가능성(확인 필요).
- 요청한 노드 `2:513`은 위 5개 매핑에 포함되지 않음 → 별도 프레임(아마 화면/페이지 단위). `src/pages/Page.tsx`는 주석상 `node 50:7707` 기준으로 작성되어 있어 **요청 노드(2:513)와 코드가 참조 중인 노드(50:7707)가 다름** — 어느 쪽이 최신인지 디자이너/요청자 확인 필요.
- 후속 조치: Figma MCP 가능 환경에서 `get_design_context(fileKey=wI6pBhRdGbjZSzCaBXlQO1, nodeId=2:513)` + `get_screenshot` 실행 → `Page.tsx` 레이아웃(컨테이너 1048px, 좌우 거터 20px, 카드 그리드 156/223px, 컬럼 280px 등)과 대조.

---

## 3. Figma 대비 코드 구조 (간접 비교 결과)

> 아래는 코드 주석에 명시된 Figma 출처 수치를 기준으로 한 검토이며 실측 검증은 아님.

- **페이지 구성(`Page.tsx`)**: Navbar → 본문(list-top: 컴팩트 카드 그리드 6개 + 세로 배너 + 로그인 패널 + 가로 배너 / list-bottom: 디테일 카드 그리드 6개 + 멜론차트 컬럼 / 하단 공지 스트립) → Footer. 컨테이너 폭 1048px, 좌우 패딩 `--spacing-lg`(20px). 컴팩트 카드 156px×3 grid, 디테일 카드 223px×3 grid, 차트/로그인 컬럼 280px. — 모두 토큰 또는 명시 상수 사용. **누락 컴포넌트 없음**(디자인 시스템 19개 중 ChartElementRank/ChartElementTab/ChartElementThumb/ChartTab/Icon/SearchBar/Tab은 페이지에 직접 등장하지 않으나 상위 컴포넌트 내부에서 사용되거나 독립 컴포넌트로 존재).
- **요청 노드 불일치**: 요청 `2:513` vs 코드 참조 `50:7707`. 두 노드가 같은 화면의 다른 버전인지, 다른 화면인지 확인 필요. 이 차이로 인해 "Figma와 다른 부분"의 정확한 enumeration은 보류.
- **Code Connect 불완전**: 매핑 JSON 5건 중 `.figma.tsx` 실제 파일은 2건(Button, Logo). Navbar/Gnbmenu/DisplayKeyword는 `.figma.tsx` 누락.

---

## 4. 수정 필요 항목 (우선순위순)

### P0 — 인프라 / 차단성

1. **테스트 러너 부재** — `vitest`(+`@vitejs/plugin-react`는 이미 있음) 설치하고 `package.json`에 `"test": "vitest"` 스크립트 추가. 19개 `*.test.tsx`가 실행조차 안 되는 상태. 프로젝트 규칙(CLAUDE.md)과 실제가 불일치. _(이 에이전트는 수정하지 않음 — 별도 작업 필요)_

### P1 — Figma 검증 (이번에 못한 것)

2. **Figma MCP 재실행** — figma-implementer 또는 메인 에이전트에서 `get_design_context` / `get_screenshot` / `get_variable_defs` 실행하여 7️⃣·8️⃣ 항목 완료.
3. **요청 노드(2:513) vs 코드 참조 노드(50:7707) 불일치 해소** — 디자이너/요청자에게 어느 노드가 정본인지 확인. `Page.tsx` 상단 `data-figma-node="50:7707"` 주석도 함께 갱신.
4. **Code Connect 누락 보강** — `figma-code-connect.json`에 등록된 Navbar(35:13955)/Gnbmenu(31:26337)/DisplayKeyword(2128:778)에 대한 `*.figma.tsx` 작성 및 publish.

### P2 — 토큰 준수 (쉬운 수정)

5. `Card.tsx` L220/246/405 `lineHeight: "18px"` → `var(--line-height-18)` (토큰 이미 존재).
6. `Banner.tsx` L189 `lineHeight: "28px"` → `var(--line-height-28)` (토큰 이미 존재).
7. `Card.tsx` L255/256 `right/bottom: "12px"` → `var(--spacing-sm)` (토큰 이미 존재).

### P3 — 토큰 준수 (디자이너 확인 또는 토큰 신설 필요)

8. `Card.tsx` L404 `fontSize: "11px"` — 11px 폰트 토큰 신설 vs `--font-size-12` 통일 결정.
9. `Card.tsx` L344 `gap: "6px"`, L448/520 `gap: "2px"`, `DisplayKeyword.tsx` L107 `gap: "1px"` — 디자인 의도 확인 후 가장 가까운 spacing 토큰으로 정규화하거나 토큰 신설.
10. `Card.tsx` L214/240 `var(--primitive-black-80)` 직참조 — `--surface-overlay` 류 semantic 토큰 신설 검토.
11. 반복되는 고정 폭 `280px`(LoginPanel/ChartList/ChartElementTab/Banner-horizontal) 등 공통 레이아웃 상수 추출(선택).

### 양호 (조치 불필요)

- 빌드/타입 안전성 ✅
- Story/Test/index 4파일 규칙 19/19 ✅
- hex/rgb/Tailwind 기본값 하드코딩 0건 ✅
- Story 품질(satisfies/autodocs/design.url/play) 19/19 ✅
