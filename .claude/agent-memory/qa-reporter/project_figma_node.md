---
name: Figma node mismatch (request vs code)
description: 사용자가 비교 요청한 Figma 노드 2:513 vs Page.tsx가 참조 중인 노드 50:7707 불일치
type: project
---

melon 쇼케이스 페이지 관련: 사용자가 QA 비교 대상으로 준 Figma 노드는 `2:513`(fileKey `wI6pBhRdGbjZSzCaBXlQO1`)인데, `src/pages/Page.tsx`는 코드 주석/`data-figma-node` 속성상 노드 `50:7707`을 기준으로 작성되어 있음. 두 노드가 같은 화면의 다른 버전인지 다른 화면인지 미확인.

**Why:** "Figma와 다른 부분"을 정확히 enumerate하려면 어느 노드가 정본인지 알아야 함.
**How to apply:** Figma 비교 QA 시 이 불일치를 리포트에 명시하고 디자이너/요청자에게 확인 요청. 확인되면 이 메모 갱신 또는 삭제.
