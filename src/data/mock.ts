/*
 * 목업 데이터 — 실제 API가 정해지기 전까지 화면 확인용.
 * 문구는 Figma 시안 텍스트를 그대로 옮겼다.
 */
import {
  Activity,
  FileText,
  Layers,
  ShieldCheck,
  TrendingUp,
  type IconPaths,
} from '../components/iconPaths';
import type { SelectOption } from '../components/Select';

export const USER_NAME = '이승연';

export const DOMAIN_OPTIONS: SelectOption[] = [
  { value: 'all', label: '전체 도메인' },
  { value: 'equipment', label: '설비 데이터' },
  { value: 'material', label: '자재 데이터' },
];

/** Figma에는 "최근 3개월"만 있음 — 나머지 옵션은 임의 추가 */
export const PERIOD_OPTIONS: SelectOption[] = [
  { value: '1m', label: '최근 1개월' },
  { value: '3m', label: '최근 3개월' },
  { value: '6m', label: '최근 6개월' },
  { value: '1y', label: '최근 1년' },
];

export const SORT_OPTIONS: SelectOption[] = [
  { value: 'latest', label: '최신순' },
  { value: 'name', label: '이름순' },
];

export type PromptSuggestion = { lines: [string, string]; icon: IconPaths };

/** 추천 질문 — 새로고침 시 4개씩 순환 */
export const PROMPT_SUGGESTIONS: PromptSuggestion[] = [
  { lines: ['설비 이상 징후 원인과', '조치 이력 찾아줘'], icon: Activity },
  { lines: ['이번 주 현장 작업일지', '요약해줘'], icon: FileText },
  { lines: ['자재 입출고 데이터에서', '이상 패턴 분석해줘'], icon: TrendingUp },
  { lines: ['안전 점검 체크리스트', '초안 작성해줘'], icon: ShieldCheck },
  { lines: ['라인별 불량률을', '주간 단위로 비교해줘'], icon: Activity },
  { lines: ['지난달 에너지 사용량', '추이 보여줘'], icon: TrendingUp },
  { lines: ['설비별 정지 시간', '순위 정리해줘'], icon: Layers },
  { lines: ['분기별 안전 점검 결과', '보고서 만들어줘'], icon: FileText },
];

export const POPULAR_KEYWORDS = [
  '설비 가동률',
  '작업일지 요약',
  '자재 입출고',
  '안전 점검',
  '불량률 추이',
  '에너지 사용량',
];

export type GraphItem = {
  id: string;
  lines: [string, string];
  icon: IconPaths;
  domain: 'equipment' | 'material' | 'safety' | 'quality';
  /** 검색용 키워드 */
  tags: string[];
  /** 만든 날짜 (정렬용) */
  createdAt: string;
};

export const GRAPHS: GraphItem[] = [
  { id: 'g1', lines: ['설비별 월간', '가동률 추이'], icon: TrendingUp, domain: 'equipment', tags: ['설비 가동률'], createdAt: '2026-11-28' },
  { id: 'g2', lines: ['1라인 설비', '가동률 일별 변화'], icon: TrendingUp, domain: 'equipment', tags: ['설비 가동률'], createdAt: '2026-11-25' },
  { id: 'g3', lines: ['설비 가동률과', '불량률 비교'], icon: Activity, domain: 'equipment', tags: ['설비 가동률', '불량률 추이'], createdAt: '2026-11-21' },
  { id: 'g4', lines: ['정지 시간 기준', '가동률 순위'], icon: TrendingUp, domain: 'equipment', tags: ['설비 가동률'], createdAt: '2026-11-18' },
  { id: 'g5', lines: ['설비 유형별', '가동률 분포'], icon: Layers, domain: 'equipment', tags: ['설비 가동률'], createdAt: '2026-11-12' },
  { id: 'g6', lines: ['교대조별', '가동률 비교'], icon: Activity, domain: 'equipment', tags: ['설비 가동률'], createdAt: '2026-11-05' },
  { id: 'g7', lines: ['점검 전후', '가동률 변화'], icon: ShieldCheck, domain: 'equipment', tags: ['설비 가동률', '안전 점검'], createdAt: '2026-10-29' },
  { id: 'g8', lines: ['분기별 설비', '가동률 요약'], icon: FileText, domain: 'equipment', tags: ['설비 가동률'], createdAt: '2026-10-20' },
  { id: 'g9', lines: ['라인별 불량률', '주간 비교'], icon: Activity, domain: 'quality', tags: ['불량률 추이'], createdAt: '2026-11-27' },
  { id: 'g10', lines: ['자재 입출고', '월별 현황'], icon: Layers, domain: 'material', tags: ['자재 입출고'], createdAt: '2026-11-26' },
  { id: 'g11', lines: ['안전 점검 결과', '분기별 추이'], icon: ShieldCheck, domain: 'safety', tags: ['안전 점검'], createdAt: '2026-11-24' },
  { id: 'g12', lines: ['현장 작업일지', '주간 요약'], icon: FileText, domain: 'safety', tags: ['작업일지 요약'], createdAt: '2026-11-15' },
  { id: 'g13', lines: ['공장별 에너지', '사용량 추이'], icon: TrendingUp, domain: 'equipment', tags: ['에너지 사용량'], createdAt: '2026-11-10' },
];

/** "최근에 만든 그래프" — Figma 시안 순서 */
export const RECENT_GRAPH_IDS = ['g1', 'g9', 'g10', 'g11'];

/* ── 채팅: 월별 크레딧 보고서 ── */

export const MONTHLY_CREDITS = [
  { month: '1월', value: 3220 },
  { month: '2월', value: 3500 },
  { month: '3월', value: 3920 },
  { month: '4월', value: 4130 },
  { month: '5월', value: 3780 },
  { month: '6월', value: 4270 },
  { month: '7월', value: 4620 },
  { month: '8월', value: 4900 },
  { month: '9월', value: 5600 },
  { month: '10월', value: 5180 },
  { month: '11월', value: 5080 },
];

export const CREDIT_TOTAL = MONTHLY_CREDITS.reduce((sum, m) => sum + m.value, 0); // 48,200

export const CREDIT_BY_FEATURE = [
  { name: '분석 리포트', percent: 42, color: 'var(--chart-brand-75)' },
  { name: '그래프 생성', percent: 28, color: 'var(--chart-brand-50)' },
  { name: '문서 요약', percent: 18, color: 'var(--chart-brand-30)' },
  { name: '기타', percent: 12, color: 'var(--chart-brand-15)' },
];

export const CREDIT_BY_TEAM = [
  { team: '생산팀', value: 15400 },
  { team: '품질팀', value: 12100 },
  { team: '설비팀', value: 10800 },
  { team: '안전팀', value: 9900 },
];

export const formatNumber = (n: number) => n.toLocaleString('ko-KR');
