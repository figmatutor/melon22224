---
name: Project test infra gap
description: melon 프로젝트 — 테스트 파일은 있으나 실행 러너(vitest)가 설정되지 않음
type: project
---

`src/components/ui/` 19개 컴포넌트 모두 `*.test.tsx` 파일을 가지고 있으나(`@storybook/test` import 기반), `package.json`에 `test` 스크립트가 없고 `vitest`가 devDependencies에 없음. CLAUDE.md / 전역 규칙은 "테스트: Vitest + @storybook/test", "`npm test` — Vitest"를 명시 → 설정과 실제 상태 불일치.

**Why:** QA 시 3️⃣ 테스트 실행 단계를 수행할 수 없음. 회귀 검증 자동화가 사실상 안 됨.
**How to apply:** QA 리포트 작성 시 "테스트 실행: 실행 불가 (러너 미설정)"로 보고하고 P0 우선순위 권고에 포함. 이 상태가 해소되었는지(vitest 설치 + test 스크립트 추가) 매번 package.json로 먼저 확인.
