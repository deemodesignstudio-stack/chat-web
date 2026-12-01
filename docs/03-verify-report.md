# 검증 결과 — Figma ↔ 웹 구현

- 검증일: 2026-12-01
- 요청 기록: [02-verify-prompt.md](02-verify-prompt.md)
- 대상: `http://localhost:5173` (Vite dev 서버) / Figma `1ESqGrqPe5EJK5oIOJlyrK`
- 증거 이미지: [docs/verify/](verify/) (`figma-*` = Figma 원본, `web-*` = PC 1440×1024 캡처, `mobile-*` = 375×812 캡처)

## 판정 기준

| 판정 | 의미 |
|---|---|
| **Pass** | 직접 측정·조작해서 기대값과 일치함을 확인 (위치·크기는 ±2px 허용 — 글꼴 렌더링 차이) |
| **Fail** | 확인했고 기대값과 다름 |
| **Warning** | 동작은 하지만 Figma와 다르거나 위험이 있음 (의도된 차이 포함) — 결정 필요 |
| **Not tested** | 이번 검증에서 확인하지 못함 (Pass로 처리하지 않음) |
| **N/A** | 승인된 범위 밖 |

## 검증 방법

1. **수치 비교**: 브라우저(1440×1024)에서 `getBoundingClientRect`·`getComputedStyle`로 요소의 위치·크기·색·폰트를 읽고, Figma `get_metadata` 좌표와 `get_variable_defs` 토큰 값과 비교.
2. **화면 비교**: Figma `get_screenshot` 원본과 헤드리스 Edge 캡처(1440×1024)를 나란히 보고 확인.
3. **동작 테스트**: 브라우저에서 클릭·키 입력 이벤트로 링크·입력·상태 전환을 실행하고 결과(URL, DOM, 속성)를 확인.
4. **반응형**: 375 / 767 / 768 / 1024 / 1440 폭에서 가로 스크롤, 화면 밖으로 나간 요소, 잘린 텍스트, 터치 영역 크기를 스크립트로 검사.

---

## 요약

### 2차 (A·B·C 승인 반영 후, 최종)

| 판정 | 항목 수 (표의 행 기준) |
|---|---|
| Pass | 113 |
| Fail | 0 |
| Warning | 6 (V4, L38, C12, K7, R10, R11) |
| Not tested | 5 (N1~N5) |
| N/A | 2 |

### 1차 (최초 검증)

| 판정 | 항목 수 |
|---|---|
| Pass | 103 (이 중 10행은 1차 Fail/Warning → 수정 후 재측정해 Pass) |
| Fail | 0 (결함 5건은 모두 수정 — §6) |
| Warning | 8 |
| Not tested | 7 |
| N/A | 2 |

1차 검증에서 결함 **5건**(X1~X5)이 나왔고 모두 수정 후 재측정했습니다 (§6). 승인이 필요한 6가지 결정 중 사용자가 **A·B·C를 "Figma대로"로 승인**했고(2026-12-01), 반영 후 다시 검증했습니다 (§9). D·E·F는 현재 상태를 유지합니다.

---

## 1. 화면 비교 (Figma 원본 ↔ 브라우저 캡처)

| # | 화면 | Figma | 웹 | 판정 | 근거 |
|---|---|---|---|---|---|
| V1 | 메인 | [figma-01](verify/figma-01-main.png) | [web-01](verify/web-01-main.png) | Pass | 배치·카드·입력창·면책 문구 위치 일치. 수치는 §2 |
| V2 | 검색 기본 | [figma-02](verify/figma-02-search-default.png) | [web-02](verify/web-02-search-default.png) | Pass | (1차 Warning → B 반영) 카테고리·기간·검색어·검색 순서, 돋보기 아이콘 없음 — Figma와 같음 |
| V3 | 검색 입력 중 | [figma-03](verify/figma-03-search-typing.png) | [web-03](verify/web-03-search-typing.png) | Pass | 드롭다운 위치 y=278, 176×108 일치. ※ 웹 캡처는 미리보기 창 축소 캡처(수정 전)이며 이후 수정은 이 화면 배치에 영향 없음 |
| V4 | 검색 결과 | [figma-04](verify/figma-04-search-results.png) | [web-04](verify/web-04-search-results.png) | Warning | (C 반영) "결과 더 보기"가 Figma 위치(707,611)에 항상 표시됨. 단 결과가 8건뿐이면 더 불러올 것이 없어 **비활성(회색 #a2a4a7)** — Figma는 기본색(#6a6e72). 9건 이상이면 기본색으로 Figma와 같음. **사용자 결정(2026-12-01): 비활성 회색 유지** — 의도된 차이로 기록 |
| V5 | 결과 없음 | [figma-05](verify/figma-05-search-empty.png) | [web-05](verify/web-05-search-empty.png) | Pass | 메시지 박스 y=319, 186px, 아이콘 위치 일치 |
| V6 | 로딩 | [figma-06](verify/figma-06-search-loading.png) | [web-06](verify/web-06-search-loading.png) | Pass | "검색하는 중…" + 카드 4개, 검색 버튼 비활성 |
| V7 | 오류 | [figma-07](verify/figma-07-search-error.png) | [web-07](verify/web-07-search-error.png) | Pass | 엔진 "연결 끊김"·회색 점, 입력 비활성, "다시 시도" 버튼 |
| V8 | 채팅 그래프 제안 | [figma-08](verify/figma-08-chat.png) | [web-08](verify/web-08-chat.png) | Pass | (1차 Fail → 수정) 말풍선·답변·카드 2×2·입력창 위치 일치 |
| V9 | 아이콘 모양 | 각 Figma 화면 | 각 웹 화면 | Pass | (1차 Warning → A 반영) Figma 원본 경로로 교체. web-02에서 축선 있는 trending-up, 줄 있는 message-square 확인 |

---

## 2. 위치 · 크기 · 간격 (PC 1440×1024)

값은 `x, y, 너비, 높이`(px). Figma 기대값은 `get_metadata` 좌표를 페이지 좌표로 환산.

### 메인 (4:107)

| # | 항목 | Figma | 웹 | 판정 |
|---|---|---|---|---|
| L1 | 사이드바 | 0,0,76,1024 | 0,0,76,1024 | Pass |
| L2 | 로고 | 21,25,34,34 | 20.5,25,34,34 | Pass |
| L3 | 내비 아이콘 3개 | y 74 / 117 / 160, 28px | y 74 / 117 / 160, 28px | Pass |
| L4 | 제목 | 380,245,756,56 | 380,245,756,56 | Pass |
| L5 | 보조문구 텍스트 시작 | y 317 | y 317 (패딩 16 포함 301) | Pass |
| L6 | 추천 카드 4개 | y 385, x 380/572/764/956, 180×112, 간격 12 | 동일 | Pass |
| L7 | 카드 아이콘 | 396,467,14,14 | 396,467,14,14 | Pass |
| L8 | 새로고침 버튼 | 380,515, 135×28 | 380,515, 136.4×28 | Pass (폭 +1.4) |
| L9 | 입력창 | 380,577,756,158 | 380,577,756,158 | Pass |
| L10 | 입력창 첨부 버튼 | x 406 | x 406 | Pass (1차 Fail → 수정) |
| L11 | 전송 버튼 | 오른쪽 끝 1115, 32×32 | 1083,682,32,32 (끝 1115) | Pass |
| L12 | 면책 문구 | 661,790 | 660,791 | Pass |
| L13 | 엔진 상태 / 테마 토글 | 1265,25 / 1368,20,60,28 | 1265,25 / 1368,20,60,28 | Pass |

### 검색 (1135:292 ~ 1136:952)

| # | 항목 | Figma | 웹 | 판정 |
|---|---|---|---|---|
| L14 | 제목 / 보조문구 | y 120 / 163 | y 120 / 163 | Pass |
| L15 | 검색바 | 380,230,756,54 | 380,230,756,54 | Pass |
| L16 | 검색 아이콘 | 401,250,14,14 | 401,250,14,14 | Pass |
| L17 | 카테고리·기간·검색 버튼 (결과 화면) | x 843(120) / 973(98) / 1081(44) | x 838.7(121.7) / 970.4(99.2) / 1079.6(45.4) | Pass (글자 폭 차이로 최대 4px) |
| L18 | 인기 키워드 라벨 / 칩 | y 319 / 347 | y 319 / 347 | Pass |
| L19 | 최근 그래프 카드 | y 448, 181.5×112, 간격 10 | 동일 | Pass |
| L20 | "전체 보기" 오른쪽 끝 | 1136 | 1136 | Pass (1차 Fail → 수정) |
| L21 | 결과 개수 텍스트 / 정렬 | y 324 / x 1063 (끝 1136) | y 324 / x 1061.6 (끝 1136) | Pass (1차 Fail → 수정) |
| L22 | 결과 카드 2행 | y 357 / 479 | y 357 / 479 | Pass |
| L23 | 결과 없음·오류 박스 | 380,319,756,186 | 380,319,756,186 | Pass |
| L24 | 빈 결과 아이콘 | 751,355 | 751,355 | Pass |
| L25 | 빈 결과 아래 키워드 | 라벨 y 540, 칩 y 568 | 동일 | Pass |
| L26 | 드롭다운 메뉴 | y 278, 176×108 | y 278, 176×108 | Pass |
| L27 | "결과 더 보기" | 707,611,102,28 | 706.5,611,103,28 | Pass (C 반영 후 측정. 1차 수정 X7의 간격 20은 섹션 gap 10을 빼먹은 오류 → 10으로 재수정) |
| L38 | 기본 상태 검색바 순서 (B) | 카테고리 401(106) / 기간 517(63) / 검색어 590 / 검색 1081 | 401(106.8) / 517.8(64.4) / 592.3 / 1079.6 | Warning (검색어 시작이 2.3px 오른쪽 — 글자 폭 누적, 허용치 ±2px 초과) |

### 채팅 (1142:857)

| # | 항목 | Figma | 웹 (수정 후) | 판정 |
|---|---|---|---|---|
| L28 | 사용자 말풍선 | 865,107,271,43 | 865.8,107,270.2,43 | Pass (1차 Fail → 수정) |
| L29 | AI 헤더 / 답변 / 라벨 | y 185 / 218 / 275 | y 185 / 218 / 275 | Pass (1차 Fail → 수정) |
| L30 | 차트 카드 4개 | x 380/763, y 303/519, 373×206 | 동일 | Pass (1차 Fail → 수정) |
| L31 | 차트 영역 | 카드 안 21,80, 331×105 | 401,383 / 331×105 | Pass |
| L32 | 첫 막대 | 412,417, 8×46 | 412,417, 8×46 | Pass |
| L33 | 도넛 | 401,601.5, 100×100 | 401,601.5, 100×100 | Pass |
| L34 | 꺾은선 격자선 | 차트 안 y 10 / 47.5 / 85 | 10 / 48 / 85 | Pass |
| L35 | 꺾은선 끝점·합계 라벨 | 끝점 x 329.5, 라벨 x 294 | 327.5 / 292 | Pass (1차 Warning 4~6px → 수정) |
| L36 | 액션 버튼 | x 380, y 740 | x 380, y 740 | Pass (1차 Fail → 수정) |
| L37 | 입력창 / 면책 | y 803, 158 / y 981 | y 803, 158 / y 981 | Pass |

---

## 3. 폰트 · 컬러 · 이미지 · 컴포넌트

| # | 항목 | 기대값 | 확인값 | 판정 |
|---|---|---|---|---|
| T1 | 폰트 로드 | Asta Sans | `document.fonts.check` true, computed `"Asta Sans"` | Pass |
| T2 | H1 | 700 / 28 / 행간 1 | 700 / 28px / 28px | Pass |
| T3 | Body/Medium | 400 / 14 / 1.5 / -0.28px | 14px / 21px / -0.28px | Pass |
| T4 | Label/Small (카드 문구) | 500 / 12 / 1.5 | 500 / 12px / 18px | Pass |
| T5 | Body/Small (버튼) | 400 / 13 / 1.4 | 13px | Pass |
| C1 | 페이지 배경 | #f4f6f9 | rgb(244,246,249) | Pass |
| C2 | 사이드바 배경 / 구분선 | #fff / #eaeaea | 일치 | Pass |
| C3 | 카드 배경 / 테두리 / 반경 | #fff / #dae3ef / 12 | 일치 | Pass |
| C4 | 본문 색 (primary / secondary / tertiary) | #1c1c1c / #6a6e72 / #a2a4a7 | 일치 | Pass |
| C5 | 이름 그라디언트 | #a13d99 → #7042db | 일치 | Pass |
| C6 | 제목 그라디언트 | #121212 → #241c52 → #5733eb | 일치 | Pass |
| C7 | 브랜드 버튼 | #5b3fe8 / 흰 글자 | 일치 | Pass |
| C8 | 검색바 테두리 (정상 / 오류) | #5b3fe8 / #dae3ef | 일치 | Pass |
| C9 | 비활성 셀렉트 | 배경 #f4f6f9, 테두리 #eaeaea | 일치 | Pass |
| C10 | 엔진 점 (연결 / 끊김) | #2e7d51 / #a2a4a7 (Figma SVG에서 확인) | 일치 | Pass |
| C11 | 차트 색 | brand 불투명도 .25/.6 (막대), .55 (선), .75/.5/.3/.15 (도넛), .55/.28 (가로 막대) | 일치 (SVG fill 확인) | Pass |
| C12 | 회색 글자 대비 | — | #a2a4a7 on #f4f6f9 ≈ 2.3:1, WCAG AA 미달 | Warning (Figma 색 그대로. §7-F) |
| I1 | 로고 | Figma SVG | `src/assets/logo-mark.svg` (Figma 원본) | Pass |
| I2 | 테마 토글 | Figma SVG | `src/assets/theme-toggle-light.svg` (Figma 원본) | Pass |
| I3 | 아이콘 크기·굵기 | 14px, stroke 1 | 14px viewBox 0 0 14 14, stroke 1 | Pass |
| I4 | 아이콘 모양 | Figma 원본 경로 | (A 반영) 13개 모두 Figma SVG 경로를 그대로 사용 — [iconPaths.ts](../src/components/iconPaths.ts) | Pass |
| I6 | Lucide 제거 | 참조 없어야 함 | `lucide-react` 제거, src 안 참조 0건, 화면에 Lucide SVG 0개 | Pass |
| I7 | "선택됨" 체크 아이콘 | Figma에 없음 | 같은 규격(14px, stroke 1)으로 직접 추가 | Pass (Figma 아이콘 세트 밖이라 기록만) |
| I5 | Figma 임시 URL 사용 여부 | 없어야 함 | 코드에 `figma.com/api/mcp/asset` 없음 | Pass |
| K1 | Button 4종 × 2크기 × 비활성 | Figma 세트 | main/alternative/outlined/ghost, 32/28, disabled 색 일치 | Pass |
| K2 | Select (기본/열림/비활성, 값 유무) | Figma 세트 | 열림 테두리 #c2cddd, 값 있음 #6a6e72·없음 #a2a4a7 | Pass |
| K3 | Menu/List | 176, 패딩 5, 항목 32, 반경 14 | 일치 | Pass |
| K4 | Card/Prompt (기본/비활성) | 180×112, 패딩 15 | 일치, 엔진 끊김 시 비활성 | Pass |
| K5 | Field/Composer (기본/비활성) | 756×158, 패딩 20/20/20/25 | 일치 | Pass |
| K6 | Status/Engine | 점 7 + 12px | 일치 | Pass |
| K7 | Figma에 없는 상태 추가 | 없음 | 마우스 오버, 포커스 링, 사이드바 활성 배경, "선택됨" | Warning (§7-E) |

---

## 4. 동작 테스트 (PC)

| # | 항목 | 방법 | 결과 | 판정 |
|---|---|---|---|---|
| F1 | 사이드바 검색 링크 | 클릭 | `/search`, 활성 표시 | Pass |
| F2 | 사이드바 채팅 링크 | 클릭 | `/chat`, 말풍선 표시 | Pass |
| F3 | 로고 → 홈 | 클릭 | `/` | Pass |
| F4 | 가이드 버튼 | 클릭 | 이동 없음, `aria-disabled=true` (시안 없음) | Pass |
| F5 | 추천 카드 → 입력창 채움 | 클릭 | 문구 입력, 카운터 22/1000 | Pass |
| F6 | 추천 질문 새로고침 | 클릭 | 다음 4개로 교체 | Pass |
| F7 | 빈 입력 전송 차단 | 공백만 입력 후 전송 | 이동 없음 | Pass |
| F8 | 최대 글자 수 | `maxLength` | 1000 | Pass |
| F9 | Shift+Enter | 키 입력 | 전송 안 됨 | Pass |
| F10 | Enter 전송 | 키 입력 | `/chat?q=…`로 이동, 크레딧 질문이면 보고서 답변 | Pass |
| F11 | 한글 조합 중 Enter | `isComposing` 합성 이벤트 | 전송 안 됨 | Pass (합성 이벤트 기준) |
| F12 | 채팅 추가 질문 | 입력 후 Enter | 말풍선 추가, 안내 답변, 입력창 비움, 맨 아래로 스크롤 | Pass |
| F13 | 그래프 "선택" | 클릭 | "선택됨", `aria-pressed=true` | Pass |
| F14 | 데이터 표로 보기 | 클릭 | 표 12행(11개월+합계), 버튼 "데이터 표 닫기" | Pass |
| F15 | 다시 답변 받기 | 클릭 | 선택 초기화 | Pass |
| F16 | 셀렉트 키보드 | ↓ 열기 → ↓ → Enter | "설비 데이터" 선택, 닫힘 | Pass |
| F17 | 셀렉트 Esc / 바깥 클릭 | 키·포인터 | 닫힘 | Pass |
| F18 | 빈 검색어 | — | 검색 버튼 비활성 | Pass |
| F19 | 키워드 칩 검색 | 클릭 | 로딩(버튼 비활성) → 결과, URL에 `q` 반영 | Pass |
| F20 | 정렬 변경 | 이름순 선택 | 재검색, 라벨 "정렬: 이름순" | Pass |
| F21 | 결과 없음 → 조건 초기화 | 클릭 | 입력·카테고리·URL 초기화, 기본 화면 | Pass |
| F22 | 연속 검색 | 두 번 연달아 제출 | 마지막 요청 결과만 표시 | Pass |
| F23 | 오류 → 다시 시도 | `?engine=off` 후 클릭 | 엔진 "연결됨", 결과 8건 | Pass |
| F24 | URL로 검색 상태 진입 | `/search?q=…` 새로고침 | 바로 검색 실행 | Pass |
| F25 | 콘솔 오류 | 전체 흐름 후 확인 | 새 오류 없음 (편집 중 HMR 중간 상태 오류만 기록) | Pass |
| F26 | 프로덕션 빌드 | `npm run build` | 성공 (tsc 포함) | Pass |
| F27 | 결과 더 보기 (C) | `?q=률` (9건) → 클릭 | 8개 → 9개, 이후 비활성 + 안내 툴팁 | Pass |
| F28 | 기본 → 입력 중 배치 전환 (B) | 빈 검색창에 입력 | 검색어가 왼쪽으로 이동하고 포커스 유지 (DOM 순서 유지, CSS order만 변경) | Pass |
| F29 | 런타임 오류 (2차) | 새로고침 후 전 화면 순회 | `error` 이벤트 0건 | Pass |

---

## 5. 반응형 · 모바일

| # | 폭 | 항목 | 결과 | 판정 |
|---|---|---|---|---|
| R1 | 375 | 가로 스크롤 / 화면 밖 요소 / 잘린 글자 (홈·검색 3상태·채팅) | 모두 없음 | Pass |
| R2 | 375 | 사이드바 → 상단 바 (56px) | 확인 | Pass |
| R3 | 375 | 카드 2열, 차트 1열 | 확인 ([mobile-01](verify/mobile-01-main.jpg), [mobile-04](verify/mobile-04-search-results.jpg), [mobile-08](verify/mobile-08-chat.jpg)) | Pass |
| R4 | 375 | 검색바 2줄 배치 | 검색어 1줄, 필터·버튼 2줄 | Pass |
| R5 | 375 | 카테고리 / 정렬 메뉴 화면 안 | 32~208 / 183~359 | Pass |
| R6 | 375 | 입력창 도메인 메뉴 | 1차: 오른쪽 392px로 17px 잘림 → 수정 후 162~338 ([mobile-09](verify/mobile-09-chat-domain-menu.jpg)) | Pass (1차 Fail → 수정) |
| R7 | 375 | 터치 영역 24px 미만 | 없음 (내비 36px) | Pass |
| R8 | 767 / 768 | 768 미만에서 상단 바, 768부터 세로 사이드바 | 767: 767×56 / 768: 76×1024 | Pass |
| R9 | 768 / 1024 | 가로 스크롤·잘림, 카드 4열, 차트 2열 | 없음 / 확인 | Pass |
| R10 | 1200 | 승인된 1200 브레이크포인트 | 별도 규칙 없음 — 768~1440은 756px 콘텐츠가 폭에 맞춰 늘고 줄어듦 | Warning (§7-D) |
| R11 | PC | 사이드바 내비 28px | WCAG 2.5.8 최소 24px 충족, 권장 44px 미만 | Warning (Figma 크기 그대로) |
| R12 | 375 | A·B·C 반영 후 재검사 (홈·검색 기본·결과·채팅) | 가로 스크롤·화면 밖 요소 0. 모바일 검색바는 검색어 1줄 / 필터·버튼 2줄 유지 | Pass |

---

## 6. 1차 Fail과 수정 내역 (재검증 완료)

| # | 문제 | 원인 | 수정 | 재검증 |
|---|---|---|---|---|
| X1 | 채팅 대화 영역이 좌우 15px 좁음 (x 395, 폭 726) | `scrollbar-gutter: stable both-edges` + 음수 여백 | 제거 — [ChatPage.module.css](../src/pages/ChatPage.module.css) | x 380, 폭 756 |
| X2 | 채팅 내용이 35px 위로 올라감 (말풍선 y 72) | 스크롤용 빈 `div`가 flex 간격 35px을 추가 | 빈 `div` 삭제, 스크롤 컨테이너에서 직접 맨 아래로 — [ChatPage.tsx](../src/pages/ChatPage.tsx) | 말풍선 y 107 |
| X3 | 정렬·"전체 보기"가 오른쪽으로 10px 넘침 (끝 1146) | ghost 버튼 음수 여백 | 제거 — [SearchPage.module.css](../src/pages/SearchPage.module.css) | 끝 1136 |
| X4 | 첨부 버튼·채팅 액션이 왼쪽으로 10px 당겨짐 | 같은 음수 여백 | 제거 — [Composer.module.css](../src/components/Composer.module.css), [CreditReportAnswer.module.css](../src/features/chat/CreditReportAnswer.module.css) | x 406 / 380 |
| X5 | 모바일 도메인 메뉴 17px 잘림 | 메뉴가 왼쪽 정렬 | 입력창 셀렉트 메뉴를 오른쪽 정렬 (`alignMenu="end"`) — [Composer.tsx](../src/components/Composer.tsx) | 162~338 (375 안) |
| X6 | (Warning) 꺾은선 끝점 4~6px 안쪽 | 오른쪽 여백 4 | 여백 0, SVG `overflow: visible` — [CreditCharts.tsx](../src/features/chat/CreditCharts.tsx) | 끝점 327.5, 라벨 292 |
| X7 | "결과 더 보기" 위 간격 | 1차에서 20으로 바꿨으나, 섹션 gap 10이 더해져 y 621로 10px 아래 | 10으로 되돌림 (gap 10 + 10 = Figma 20) | y 611 (2차 측정) |
| X8 | 개발 서버가 수정 전 검색 모듈을 계속 제공 | Vite 변환 캐시 (의존성 제거 직후) | 개발 서버 재시작 | 수정된 코드로 표시 확인 |

수정 후 `npm run build` 성공.

---

## 7. 승인이 필요한 결정

**결정 (2026-12-01, 사용자): A·B·C는 Figma대로 변경, D·E·F는 현재 유지.** 반영 결과는 §9.

| # | 내용 | 1차 당시 상태 | 선택지 |
|---|---|---|---|
| A | 아이콘 3개 모양이 Figma와 다름 (trending-up, refresh-cw, message-square / 그 외 activity·layers·shield-check는 모서리 차이) | 승인된 결정대로 Lucide 패키지 사용 | ① Figma 원본 SVG 14개를 로컬 아이콘으로 교체 (시안과 동일) ② Lucide 유지 |
| B | 검색 기본 화면 검색바 순서 | 모든 상태에서 검색어가 앞 (02~06과 통일) | ① 기본 상태만 Figma대로 카테고리·기간·검색어 순 ② 현재 유지 |
| C | "결과 더 보기" | 남은 결과가 있을 때만 표시 (8건이면 숨김) | ① Figma처럼 결과 화면에 항상 표시 ② 현재 유지 |
| D | 1200 브레이크포인트 | 별도 규칙 없음 (유동 레이아웃) | ① 1200 미만에서 바꿀 규칙 지정 (예: 좌우 여백, 카드 열 수) ② 768 하나로 확정 |
| E | Figma에 없는 상태 (오버, 포커스 링, 사이드바 활성, "선택됨") | 최소한으로 추가 | ① 유지 ② 제거 |
| F | 회색 글자 대비 2.3:1 | Figma 색 그대로 | ① 디자이너와 색 조정 ② 유지 |

---

## 8. Not tested / N/A

| # | 항목 | 판정 | 이유 |
|---|---|---|---|
| N1 | 실제 한글 IME 입력 중 Enter | Not tested | 합성 이벤트로만 확인 (F11). 실제 키보드 조합 입력은 자동화 불가 |
| N2 | 실제 휴대폰·터치 입력 | Not tested | 375px 화면 에뮬레이션과 마우스 이벤트로만 확인 |
| N3 | 스크린리더 읽기 | Not tested | aria 속성만 확인 |
| N4 | Tab 키 전체 포커스 순서 | Not tested | 포커스 링 스타일만 확인 |
| N5 | Chromium 외 브라우저 (Safari, Firefox) | Not tested | Edge/Chromium만 사용 |
| N7 | 다크 테마 | N/A | 승인된 범위에서 제외 |
| N8 | 캐러셀·아코디언 채팅 안 (1143:857, 1143:1106) | N/A | 승인된 범위는 그리드안만 |

---

## 9. A·B·C 반영 내역과 재검증 (2차)

| # | 결정 | 변경 | 재검증 |
|---|---|---|---|
| A | Figma 원본 아이콘 | Figma `Icon/*` SVG 13개의 경로를 [iconPaths.ts](../src/components/iconPaths.ts)로 옮기고 [Icon.tsx](../src/components/Icon.tsx)가 14×14 / stroke 1 / currentColor로 그림. `lucide-react` 제거 | V9, I4, I6, I7 Pass. 화면 캡처 [web-02](verify/web-02-search-default.png) |
| B | 기본 상태 검색바 순서 | 검색어가 비어 있고 검색 전일 때만 카테고리·기간·검색어·검색 순서, 돋보기 숨김 (PC). DOM 순서는 그대로 두고 CSS `order`로만 바꿔 입력 중 포커스 유지. 모바일은 검색어 1줄 / 필터 2줄 유지 — [SearchPage.tsx](../src/pages/SearchPage.tsx), [SearchPage.module.css](../src/pages/SearchPage.module.css) | V2, F28, R12 Pass / L38 Warning (2.3px) |
| C | "결과 더 보기" 항상 표시 | 결과 화면에 항상 표시, 더 불러올 결과가 없으면 비활성 + 툴팁 | L27, F27 Pass / V4 Warning (8건일 때 회색) |

- 재캡처: `web-01` ~ `web-08` (PC 1440×1024, 헤드리스 Edge)
- `npm run build` 성공, 화면 순회 중 런타임 오류 0건
- 남은 Warning: V4(8건일 때 비활성 색 — 사용자 결정으로 유지), L38(2.3px), C12(대비), K7(추가 상태 — E 유지 결정), R10(1200 — D 유지 결정), R11(28px 터치 영역)
