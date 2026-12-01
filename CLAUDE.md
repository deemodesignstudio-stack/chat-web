# chat web — 분석 어시스턴트 UI

Figma 「실습 파일 공유」(`1ESqGrqPe5EJK5oIOJlyrK`)의 Light 화면을 구현한 프론트엔드. 조사 기록은 `docs/`.

## 스택

- React 19 + TypeScript + Vite, 라우팅 `react-router-dom`
- 스타일: **CSS Modules + CSS 변수** (Tailwind 쓰지 않음)
- 아이콘: **Figma 원본 경로** — `components/iconPaths.ts`(Figma `Icon/*`에서 생성)를 `components/Icon.tsx`로 그린다 (14×14, stroke 1, currentColor). 아이콘 패키지는 쓰지 않는다. 새 아이콘은 Figma에서 받아 같은 파일에 추가
- 차트: `recharts` (채팅 화면만, lazy 로딩)
- 폰트: Asta Sans (Google Fonts, `index.html`에서 로드)

## 명령

```
npm run dev      # http://localhost:5173
npm run build    # tsc -b + vite build (base: /chat-web/)
npm run deploy   # 빌드 → gh-pages 브랜치 강제 push (GitHub Pages)
```

- 사이트: https://deemodesignstudio-stack.github.io/chat-web/ — Pages 소스는 `gh-pages` 브랜치. `main`에 올려도 사이트는 바뀌지 않으니 `npm run deploy`까지 실행한다.
- 라우터는 `BrowserRouter basename={import.meta.env.BASE_URL}`. 링크는 항상 라우터의 `Link`/`NavLink`로 (절대 경로 `<a href="/…">` 금지).
- 하위 경로 직접 접속은 `404.html`(index 복사본)로 앱이 뜨지만 HTTP 상태는 404다.

## 폴더

```
src/
  styles/tokens.css    Figma 변수 → CSS 변수 (유일한 색·간격·폰트 출처)
  styles/global.css
  components/          공통 컴포넌트 (Figma 컴포넌트 세트와 1:1)
  features/chat/       채팅 답변·차트
  pages/               Home / Search / Chat
  data/                목업 데이터와 목업 API (실제 API 생기면 여기만 교체)
  context/             분석 엔진 연결 상태
  assets/              Figma에서 받은 SVG (로고, 테마 토글)
```

## 규칙

- 색·간격·반경·폰트는 `tokens.css`의 변수만 쓴다. 하드코딩 금지. Figma에 토큰이 없는 값은 `tokens.css` "보조 토큰"에 이름을 붙여 추가한다.
- 토큰 이름은 Figma 변수 경로를 kebab-case로 (`surface/neutral/primary` → `--surface-neutral-primary`).
- 새 UI는 먼저 기존 컴포넌트로 조합한다: `Button`(main/alternative/outlined/ghost × medium/small), `Select`, `TileCard`, `Composer`.
- 레이아웃은 flex/grid로. Figma의 절대 좌표를 그대로 옮기지 않는다. 콘텐츠 폭은 `--layout-content-max`(756).
- 반응형: `< 768px`에서 사이드바가 상단 바로 바뀐다. 카드·차트 그리드는 컨테이너 쿼리로 열 수를 줄인다.
- 다크 테마는 범위 밖 — 토글은 모양만 있고 `aria-disabled`.
- 검색바: 검색어가 비어 있는 기본 상태(PC)만 카테고리·기간·검색어 순서. DOM 순서는 바꾸지 말고 CSS `order`로만 (입력 중 포커스 유지).
- "결과 더 보기"는 결과 화면에 항상 표시, 더 불러올 결과가 없으면 비활성.
- 검증 기록은 `docs/03-verify-report.md`. 미검증 항목은 Pass로 적지 않는다.
- Figma MCP 에셋 URL은 7일 뒤 만료되므로 코드에서 직접 참조하지 않고 `src/assets/`에 받아서 쓴다.

## 목업 동작 (데모 확인용)

- `/search?q=설비 가동률` — 진입 시 바로 검색. 결과가 없는 검색어(예: `냉각수 압력 편차`)는 빈 결과 화면.
- `?engine=off` — 분석 엔진이 끊긴 상태로 시작 → 검색 시 오류 화면. "다시 시도"는 재연결 후 재검색.
- 채팅은 질문에 "크레딧"이 들어가면 크레딧 보고서 답변(그래프 4종), 아니면 안내 문구로 답한다.
