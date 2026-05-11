---
name: Figma MCP availability in qa-reporter agent
description: qa-reporter 에이전트 실행 컨텍스트에서 Figma MCP 도구가 함수 목록에 없어 호출 불가했던 사례 (2026-05-11)
type: feedback
---

2026-05-11 QA 요청(fileKey wI6pBhRdGbjZSzCaBXlQO1, node 2:513 비교) 실행 시, 시스템 리마인더에는 Figma MCP 서버 설명이 있었으나 실제 사용 가능한 함수는 Read/Write/Edit/Bash 뿐이었음. `get_design_context` / `get_screenshot` / `get_variable_defs` 호출 불가 → QA 절차의 7️⃣·8️⃣(Figma 동기화/일치) 단계를 실측 없이 "미검증"으로 보고함.

**Why:** Figma 비교 요청이 와도 이 에이전트 컨텍스트에서는 MCP 호출이 안 될 수 있음. 미리 약속하면 안 됨.
**How to apply:** Figma 비교가 포함된 요청을 받으면, 먼저 실제 사용 가능한 도구에 Figma MCP가 있는지 확인. 없으면 (1) 코드 측 QA(1~6단계)는 모두 수행하고, (2) Figma 단계는 "MCP 불가 — figma-implementer/메인 에이전트에서 재실행 필요"로 명시, (3) 코드 주석/docs/design-tokens.md/figma-code-connect.json 기반 간접 비교로 보완. 다음 실행 때 도구가 생겼는지 다시 확인할 것(상황이 바뀔 수 있음).
