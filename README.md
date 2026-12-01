# chat web — 분석 어시스턴트 UI

Figma 시안(「실습 파일 공유」)을 React로 구현한 분석 어시스턴트 웹 화면입니다.

- **메인**: 인사말, 추천 질문 카드, 질문 입력창
- **검색**: 기본 · 입력 중 · 로딩 · 결과 · 결과 없음 · 오류 6가지 상태
- **채팅**: 월별 크레딧 보고서용 그래프 4종 제안 (막대 · 꺾은선 · 도넛 · 가로 막대)

데이터는 모두 목업입니다 (`src/data/`).

**사이트:** https://deemodesignstudio-stack.github.io/chat-web/

## 실행

Node.js 20 이상이 필요합니다.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # 타입 검사 + 프로덕션 빌드 (base: /chat-web/)
npm run deploy   # 빌드 후 gh-pages 브랜치로 GitHub Pages 배포
```

GitHub Pages는 `gh-pages` 브랜치를 서비스합니다. `main`에 코드를 올린 뒤 `npm run deploy`를 실행해야 사이트에 반영됩니다.

### 상태 확인용 URL

| URL | 화면 |
|---|---|
| `/search?q=설비 가동률` | 검색 결과 |
| `/search?q=냉각수 압력 편차` | 결과 없음 |
| `/search?q=설비 가동률&engine=off` | 분석 엔진 연결 끊김 (오류) |
| `/search?q=률` | 9건 — "결과 더 보기" 동작 |
| `/chat` | 크레딧 보고서 그래프 제안 |

## 기술 스택

React 19 · TypeScript · Vite · CSS Modules + CSS 변수(Figma 토큰) · Recharts · Figma 원본 SVG 아이콘

## 문서

| 파일 | 내용 |
|---|---|
| [docs/00-prompt.md](docs/00-prompt.md) | 조사 요청 프롬프트 |
| [docs/01-research.md](docs/01-research.md) | Figma 조사 결과 (레이아웃 · 토큰 · 컴포넌트 · 위험 요소) |
| [docs/02-verify-prompt.md](docs/02-verify-prompt.md) | 검증 요청과 후속 결정 기록 |
| [docs/03-verify-report.md](docs/03-verify-report.md) | Figma ↔ 구현 검증 결과 (Pass / Fail / Warning / Not tested / N/A) |
| [docs/verify/](docs/verify/) | Figma 원본과 브라우저 캡처 비교 이미지 |
| [CLAUDE.md](CLAUDE.md) | 코드 규칙 |
