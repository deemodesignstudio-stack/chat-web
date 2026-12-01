# Figma 조사 결과 — AI 분석 어시스턴트 (chat web)

- 조사일: 2026-12-01
- 출처: Figma 파일 `1ESqGrqPe5EJK5oIOJlyrK` (실습 파일 공유) / Page 1 (`0:1`)
- 도구: Figma MCP (`get_metadata`, `get_design_context`, `get_variable_defs`, `get_screenshot`)
- 범위: 조사만 진행. **구현 코드는 작성·수정하지 않음.**
- 프롬프트 기록: [00-prompt.md](00-prompt.md)

---

## 0. 파일 구성 (Page 1)

### 화면 프레임 (모두 1440 × 1024, Light 테마만 존재)

| 노드 ID | 프레임명 | 내용 |
|---|---|---|
| 4:107 | light/AImain | 메인(홈): 인사말, 추천 질문 카드 4개, 새로고침, 입력창(Composer) |
| 1135:292 | light/Search-01-Default | 검색 기본: 검색바, 인기 키워드, 최근에 만든 그래프 |
| 1136:380 | light/Search-02-Typing | 입력 중: 검색바 포커스(보라 테두리), 카테고리 드롭다운 열림 |
| 1136:494 | light/Search-03-Results | 결과: "검색 결과 8건", 정렬(최신순), 카드 2행 × 4, "결과 더 보기" |
| 1136:676 | light/Search-04-Empty | 결과 없음: 안내 카드, "검색 조건 초기화", 대체 키워드 칩 |
| 1136:819 | light/Search-05-Loading | 로딩: "검색하는 중…", 플레이스홀더 카드 4개, 검색 버튼 비활성 |
| 1136:952 | light/Search-06-Error | 오류: 엔진 "연결 끊김", 입력 비활성, "다시 시도" 버튼 |
| 1142:857 | light/Chat-CreditReport-Suggest | 채팅 답변: 그래프 4종 2×2 그리드 제안 |
| 1143:857 | light/Chat-CreditReport-Carousel | 같은 내용을 가로 캐러셀로 (1/4, 이전·다음, 점 인디케이터) |
| 1143:1106 | light/Chat-CreditReport-Accordion | 같은 내용을 아코디언으로 (1개 펼침, 3개 접힘) |
| 1139:768 | (텍스트 메모) | "월별 크레딧 사용량 보고서 요청 채팅화면, 파이·막대 등 3~4가지 그래프 제안" — 기획 메모 |

> Chat-CreditReport 3종(Suggest / Carousel / Accordion)은 **같은 콘텐츠의 표현 방식 대안**으로 보임. 어느 것을 쓸지(또는 반응형 분기인지)는 미확정.

### 컴포넌트 세트 (캔버스 오른쪽)

| 노드 ID | 컴포넌트 | 변형(Variant) |
|---|---|---|
| 1048:54 | Button | Type: Main / Alternative / Outlined / Ghost × Size: Medium(32) / Small(28) × State: Default / Disabled × Icon only: T/F → 32종 |
| 1075:78 | Card/Prompt | State: Default / Disabled (180 × 112) |
| 1076:80 | Status/Engine | Status: Connected / Disconnected |
| 1077:156 | Field/Composer | State: Default / Disabled (756 × 158) |
| 1090:352 | Field/Select | Size: Medium/Small × State: Default/Open/Disabled × Value: Placeholder/Selected → 12종 |
| 1086:327 | Menu/List | Size: Medium(176×108) / Small(176×96) |
| 1089:284 | Toggle (테마) | Mode: Light/Dark × State: Default/Disabled |
| 1078:127 | Sidebar | 76 × 1024 |
| 1078:118 | Logo | 34 × 34 |
| 1043:* / 1089:* | Icon/* | 아래 '아이콘' 항목 참고 |

화면에 쓰였지만 **독립 컴포넌트 세트가 없는 요소**: Graph Card(검색), 키워드 칩, 검색바, 차트 카드(채팅), 사용자 말풍선, 캐러셀 내비, 아코디언 행, 빈/오류 상태 카드.

---

## 1. 레이아웃 · 그리드 · 컬러 · 폰트 · 간격 · 컴포넌트

### 레이아웃

- 기준 뷰포트 **1440 × 1024** (데스크톱 1종만 존재)
- 좌측 고정 **Sidebar 76px** (흰 배경, 오른쪽 1px 테두리 `#eaeaea`, 상단 패딩 25, 아이템 간격 15)
  - 로고 34px → 내비 아이콘 버튼 28px × 3 (가이드 `book-open`, 채팅 목록 `message-square`, 검색 `search`)
  - 하단 아이콘·아바타는 `(숨김)` 처리(hidden) — 현재 미사용
- 우측 상단 **System Controls** (right 12, top 20): 엔진 상태 + 테마 토글, 간격 8
- 본문 **Content 폭 756px**, x=380 → 사이드바 제외 영역(1364px)의 중앙 정렬
  - 메인: top 245 (세로 중앙 근처) / 검색: top 120 / 채팅: top 70, 높이 891
- 면책 문구 "AI가 부정확한 정보를 제공할 수 있습니다." 하단 중앙 (메인·검색 top 790, 채팅 top 981)
- 모든 화면이 **절대 좌표(absolute)** 로 배치됨. Content 내부는 Auto Layout(세로 스택).

### 그리드

- **Figma 레이아웃 그리드(Columns) 정의 없음.**
- 사실상 그리드: 756px 컨테이너 안에서 **4열 카드 · 간격 12px** (카드 180 / 181.5 × 112)
- 채팅 그래프 제안: **2열 · 간격 약 12px**
- 검색 결과: 4열 × 2행

### 컬러 (Figma 변수 — Light 값)

| 토큰 | 값 | 용도 |
|---|---|---|
| surface/neutral/primary | `#f4f6f9` | 페이지 배경 |
| surface/neutral/secondary | `#ffffff` | 카드, 사이드바, 입력창 |
| surface/neutral/tertiary | `#f1f4f8` | 칩, Scope 버튼 배경 |
| surface/neutral/strong | `#6a6e72` | 토글 트랙 |
| surface/neutral/inverse | `#1a1a1a` | 로고 배경 |
| surface/brand/primary | `#5b3fe8` | 전송·검색·주요 버튼 |
| surface/success/primary | `#2e7d51` | 엔진 연결 점(초록) |
| border/neutral/primary | `#dae3ef` | 카드·입력 테두리 |
| border/neutral/secondary | `#eaeaea` | 사이드바 구분선 |
| border/neutral/strong | `#c2cddd` | 강조 테두리 |
| Border/Brand/Primary | `#5b3fe8` | 포커스 검색바 테두리 (※ 이름 표기 방식이 다른 토큰과 다름) |
| foreground/neutral/primary | `#1c1c1c` | 제목·본문 |
| foreground/neutral/secondary | `#6a6e72` | 보조 텍스트 |
| foreground/neutral/tertiary | `#a2a4a7` | 플레이스홀더·면책·카운터 |
| foreground/neutral/inverse | `#ffffff` | 브랜드 버튼 라벨 |
| foreground/primary/gradation/highlight | `#a13d99 → #7042db` | 이름 강조 그라디언트("이승연님") |
| foreground/primary/gradation/heading | `#121212 → #241c52 → #5733eb` | 제목 그라디언트("무엇이 궁금하신가요?") |
| icon/neutral/secondary · tertiary · inverse · on-strong | `#6a6e72` · `#a2a4a7` · `#ffffff` · `#f1f4f8` | 아이콘 |

- **차트 색상(보라 계열 막대·라인·도넛)은 토큰으로 정의되어 있지 않음** (변수 목록에 없음).
- **Dark 테마 값 없음** — Toggle에 Dark 모드 변형은 있지만 Dark 화면·Dark 변수 값은 확인되지 않음.

### 폰트 (텍스트 스타일)

| 스타일 | 패밀리 | 굵기 | 크기 | 행간 | 자간 |
|---|---|---|---|---|---|
| Heading/H1 | Asta Sans | Bold 700 | 28 | 1.0 | 0 |
| Body/Medium | Asta Sans | Regular 400 | 14 | 1.5 | -0.28px (-2%) |
| Body/Small | Asta Sans | Regular 400 | 13 | 1.4 | 0 |
| Label/Small | Asta Sans | Medium 500 | 12 | 1.5 | 0 |

- 폰트 패밀리: **Asta Sans** (Regular / Medium / Bold 사용). 웹폰트 파일·라이선스·로딩 경로는 Figma에서 확인 불가.

### 간격 · 반경 · 그림자

| 토큰 | 값 |
|---|---|
| spacing/scale/05 | 5 |
| spacing/scale/10 | 10 |
| spacing/scale/15 | 15 |
| spacing/scale/20 | 20 |
| spacing/scale/25 | 25 |
| spacing/scale/35 | 35 |
| radius/container/medium | 12 (카드·입력창·로고) |
| radius/control/full | 9999 (버튼·칩·셀렉트) |
| Elevation/Raised/Small | drop-shadow 0 1 3 `#00000038` |

- 5 단위 스케일이지만 **토큰 미연결 raw 값이 섞여 있음**: 카드 간격 12, 제목 줄 간격 10, Content 섹션 상단 패딩 16 / 26 / 18 / 34, System Controls 간격 8.

### 컴포넌트 상세 (메인 기준)

- **Card/Prompt**: 흰 배경, 1px `#dae3ef`, r12, padding 15, 높이 112, 텍스트(Label/Small, 2줄) + 하단 14px 아이콘, 세로 space-between
- **Field/Composer**: 756 × 158, r12, padding 20/20/20/25
  - 상단: 플레이스홀더 "무엇이든 물어보세요...." + Scope 셀렉트("전체 도메인", layers 아이콘 + chevron)
  - 하단: Ghost 버튼 "파일 첨부"(circle-plus), "이미지 첨부"(image) / 카운터 "0/1000" + 전송 버튼(32px 원형, brand, arrow-right)
- **Button**: 높이 32(M)/28(S), 좌우 패딩 10, 아이콘-라벨 간격 5, 반경 full. 설명상 "라벨·아이콘 흰색은 토큰 미연결(raw #FFFFFF)"
- **Status/Engine**: 7px 점 + Label/Small 텍스트 "분석 엔진 연결됨" / "분석 엔진 연결 끊김"(회색 점)
- **Toggle**: 60 × 28, sun / moon 아이콘

---

## 2. 이미지 · 아이콘 · 인터랙션 · 반응형

### 이미지

- **비트맵 이미지 없음.** 로고는 벡터(SVG) 1개.
- 아바타 노드는 숨김 상태(이미지 없음).
- 차트(막대·라인·도넛·가로 막대)는 그림이 아니라 **데이터로 그려야 하는 요소**로 판단.

### 아이콘 (14 × 14, stroke 1, Lucide 계열 이름)

| 아이콘 | 사용처 |
|---|---|
| arrow-right | 전송 버튼, 캐러셀 다음 |
| chevron-down | 셀렉트, 정렬, 아코디언, 결과 더 보기 |
| refresh-cw | 추천 질문 새로고침, 다시 시도, 로딩 카드 |
| circle-plus | 파일 첨부 |
| image | 이미지 첨부 |
| layers | 도메인(Scope) 선택 |
| search | 사이드바·검색바·빈 상태 |
| book-open | 사이드바 가이드 |
| message-square | 사이드바 채팅 목록 |
| activity | 프롬프트 카드 |
| file-text | 프롬프트 카드, 데이터 표로 보기 |
| trending-up | 프롬프트·그래프 카드 |
| shield-check | 프롬프트·그래프 카드 |
| sun / moon (16px) | 테마 토글 |

- 컴포넌트 설명에 "시안에서 추출, 14×14 정규화, stroke 1"로 명시 → Lucide 아이콘을 그대로 쓸 수 있을 가능성 높음(확인 필요).
- 캐러셀 이전 화살표(arrow-left)는 아이콘 세트에 **없음** (화면에서만 보임).

### 인터랙션 (화면에서 추정)

| 요소 | 확인된 상태 | 비고 |
|---|---|---|
| 프롬프트 카드 | Default / Disabled | 클릭 시 동작(입력창 채움 vs 바로 전송) 미정. Hover 상태 없음 |
| 추천 질문 새로고침 | 버튼만 존재 | 카드 교체 방식·애니메이션 미정 |
| Composer | Default / Disabled | Focus·입력 중·전송 중 상태 없음. 0/1000 글자 제한 표시 |
| Scope / Field/Select | Default / Open / Disabled, Placeholder / Selected | Menu/List 드롭다운(전체 도메인 / 설비 데이터 / 자재 데이터) |
| 검색바 | 기본 / 포커스(보라 테두리) / 비활성 | 기간 필터("최근 3개월") 옵션 목록 없음 |
| 검색 흐름 | Default → Typing → Loading → Results / Empty / Error | 6단계 상태 모두 디자인됨 |
| 정렬 | "최신순" | 다른 정렬 옵션 없음 |
| 결과 더 보기 | 버튼만 | 페이지네이션 방식 미정 |
| 엔진 상태 | Connected / Disconnected | 끊김 시 검색 입력 비활성 |
| 테마 토글 | Light / Dark | Dark 화면 없음 |
| 그래프 제안 | 카드별 "선택" 버튼 | 선택 후 화면 없음. "다시 답변 받기", "데이터 표로 보기" 후속 화면 없음 |
| 캐러셀 | 1/4, 이전·다음, 점 인디케이터 | 스와이프·자동 넘김 여부 미정 |
| 아코디언 | 1개 펼침 | 여러 개 동시 펼침 허용 여부 미정 |
| 사이드바 내비 | 아이콘 3개 | 활성(Active)·Hover 상태 없음, 툴팁 없음 |

- Figma 프로토타입 연결·모션(`hasMotion`) **없음**.
- Hover / Focus / Pressed 상태는 버튼 포함 **전 컴포넌트에 없음**(Default·Disabled만).

### 반응형

- **1440 데스크톱 1종만 존재.** 태블릿·모바일 화면, 브레이크포인트 정의 없음.
- 레이아웃 그리드 없음, 화면이 절대 좌표 배치 → 반응형 규칙은 구현 시 별도로 정해야 함.
- 참고 단서: Content 756 고정 폭, 카드가 `flex: 1` (균등 분할) → 좁은 화면에서 2열/1열 전환 필요.
- 캐러셀 / 아코디언 안이 좁은 화면용 변형일 가능성 있음(추정, 미확인).

---

## 3. 기술 스택 · 폴더 구조 · 기존 MD 규칙 · 재사용 코드

- 작업 폴더 `C:\Users\YUHAN\Downloads\chat web` 는 **조사 시작 시점에 비어 있었음** (이 `docs/` 폴더만 새로 생성).
  - `package.json`, 소스 코드, 설정 파일 없음 → **기술 스택 미정**
  - git 저장소 아님
- 기존 MD 규칙: 프로젝트 `CLAUDE.md`, `README.md`, 사용자 전역 `~/.claude/CLAUDE.md` **모두 없음**.
  - Figma 안의 "MD 규칙"에 해당하는 것은 컴포넌트 설명(Button·Icon 설명)뿐.
- 재사용 코드: **없음.** Code Connect 매핑도 없음.
- Figma MCP가 내보낸 참고 코드는 React + Tailwind 형식 (기본 출력일 뿐, 스택 결정 아님).

---

## 4. 확인된 사실 / 누락 정보 / 위험 요소

### 확인된 사실

| 구분 | 내용 | 근거 |
|---|---|---|
| 화면 | Light 테마 10개 화면 (메인 1, 검색 6, 채팅 3) | get_metadata |
| 뷰포트 | 1440 × 1024 단일 | 프레임 크기 |
| 레이아웃 | 사이드바 76 + 중앙 756 콘텐츠 + 우상단 시스템 컨트롤 | design context |
| 컬러 | Semantic 토큰 약 25개 (surface / border / foreground / icon / gradient) | get_variable_defs |
| 폰트 | Asta Sans, 스타일 4종(H1 28 / Body 14·13 / Label 12) | 텍스트 스타일 |
| 간격 | 5 단위 스케일(5~35), 반경 12 / full, 그림자 1종 | 변수 |
| 컴포넌트 | Button(32종), Select(12종), Composer, Prompt Card, Status, Toggle, Menu, Sidebar, Logo | 컴포넌트 세트 |
| 아이콘 | 14px Lucide 계열 13개 + sun/moon | Icon/* 심볼 |
| 상태 | 검색 6단계(기본·입력·로딩·결과·빈·오류) 디자인됨 | 화면 |
| 이미지 | 비트맵 없음, 로고 SVG 1개 | design context |
| 로컬 | 작업 폴더 비어 있음, MD 규칙·재사용 코드 없음 | 파일 조회 |

### 누락 정보

| 항목 | 상세 | 필요한 결정 |
|---|---|---|
| 기술 스택 | 프레임워크, 스타일링 방식, 차트 라이브러리 미정 | 예: React/Next + CSS 변수 / Tailwind, 차트는 Recharts 등 |
| 반응형 | 태블릿·모바일 디자인, 브레이크포인트 없음 | 브레이크포인트와 열 전환 규칙 |
| Dark 테마 | 토글은 있으나 Dark 토큰 값·화면 없음 | Dark 지원 여부, 값 출처 |
| 인터랙션 상태 | Hover / Focus / Pressed / Active 없음 | 기본 규칙(예: 명도 변화)을 정할지 |
| 채팅 표현 방식 | 그리드 / 캐러셀 / 아코디언 3안 중 채택안 미정 | 1안 선택 또는 반응형별 분기 |
| 후속 화면 | 그래프 "선택" 이후, "데이터 표로 보기", "전체 보기", 사이드바 메뉴 이동 화면 | 범위 포함 여부 |
| 차트 색상 | 막대·라인·도넛 색이 토큰 없음 | 차트 팔레트 토큰화 |
| 폰트 파일 | Asta Sans 웹폰트 파일·라이선스·대체 폰트 | 폰트 파일 제공 또는 CDN |
| 데이터 / API | 분석 엔진 API, 검색 API, 사용자 이름, 크레딧 데이터 | 목업 데이터로 진행 여부 |
| 아이콘 | arrow-left(캐러셀 이전) 심볼 없음 | Lucide 패키지 사용 여부 |
| 접근성 | 아이콘 전용 버튼 라벨, 포커스 링 규칙 없음 | aria-label·포커스 스타일 기준 |
| 사용자 영역 | 사이드바 하단 아이콘·아바타가 숨김 | 노출 여부 |

### 위험 요소

| 위험 | 영향 | 대응 제안 |
|---|---|---|
| 절대 좌표 배치 | 그대로 옮기면 반응형 불가 | Flex/Grid로 재구성, 756 컨테이너 max-width |
| 브레이크포인트 부재 | 구현자 임의 판단 → 디자인과 어긋남 | 브레이크포인트 사전 합의 |
| 토큰 미연결 raw 값 | 버튼 흰색, 간격 8/12/16/18/26/34 등 일관성 저하 | 구현 시 별도 토큰으로 정리 |
| 토큰 이름 불일치 | `Border/Brand/Primary` 만 표기 형식이 다름 | 코드 토큰명 규칙 통일 |
| 그라디언트 텍스트 | `background-clip:text` 접근성·대비·복사 시 문제 | 대비 확인, 대체 단색 지정 |
| 대비 부족 | `#a2a4a7` on `#f4f6f9` 약 2.3:1 → WCAG AA(4.5:1) 미달 (플레이스홀더·면책·서브텍스트) | 디자이너 확인 후 색 조정 여부 결정 |
| 작은 타깃 | 사이드바 버튼 28px, 아이콘 14px | 클릭 영역 최소 확보(예: 32~44px) |
| 폰트 라이선스 | Asta Sans 미확보 시 렌더링 차이 | 폰트 확보 또는 대체 폰트 지정 |
| Figma 에셋 URL 만료 | MCP 에셋 URL 7일 후 만료 | 구현 시 SVG를 로컬로 내려받아 사용 |
| 채팅 3안 혼재 | 범위 증가·중복 구현 | 채택안 확정 후 구현 |
| Dark 테마 | 토글만 구현하면 동작 없는 UI | 범위 제외 또는 값 정의 |
| 빈 작업 폴더 | 스택·규칙이 없어 이후 일관성 위험 | 스택 확정 후 CLAUDE.md 규칙 작성 |

---

## 5. 다음 단계 (승인 필요)

구현은 승인 후 진행. 먼저 결정이 필요한 항목:

1. 기술 스택 (프레임워크 · 스타일링 · 차트 라이브러리)
2. 구현 범위 (메인 / 검색 6상태 / 채팅 — 채팅은 그리드·캐러셀·아코디언 중 어느 안)
3. 반응형 브레이크포인트와 Dark 테마 포함 여부
4. Asta Sans 폰트 파일 확보 방법
