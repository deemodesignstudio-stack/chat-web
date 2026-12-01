import { GRAPHS, type GraphItem } from './mock';

export type SearchParams = {
  query: string;
  domain: string | null; // null | 'all' = 전체
  period: string | null; // null = 전체 기간
  sort: string; // 'latest' | 'name'
};

export class EngineDisconnectedError extends Error {
  constructor() {
    super('분석 엔진과 연결이 끊겼어요');
  }
}

const TODAY = new Date('2026-12-01');
const PERIOD_MONTHS: Record<string, number> = { '1m': 1, '3m': 3, '6m': 6, '1y': 12 };
const normalize = (s: string) => s.replace(/\s+/g, '').toLowerCase();

/** 목업 검색 API. 실제 API가 생기면 이 함수만 교체한다. */
export function searchGraphs(params: SearchParams, engineConnected: boolean): Promise<GraphItem[]> {
  return new Promise((resolve, reject) => {
    window.setTimeout(() => {
      if (!engineConnected) {
        reject(new EngineDisconnectedError());
        return;
      }

      const tokens = params.query.split(/\s+/).filter(Boolean).map(normalize);
      const since = params.period
        ? new Date(TODAY.getFullYear(), TODAY.getMonth() - PERIOD_MONTHS[params.period], TODAY.getDate())
        : null;

      const results = GRAPHS.filter((g) => {
        const haystack = normalize([g.lines.join(''), ...g.tags].join(' '));
        const matchesQuery = tokens.every((t) => haystack.includes(t));
        const matchesDomain = !params.domain || params.domain === 'all' || g.domain === params.domain;
        const matchesPeriod = !since || new Date(g.createdAt) >= since;
        return matchesQuery && matchesDomain && matchesPeriod;
      }).sort((a, b) =>
        params.sort === 'name'
          ? a.lines.join(' ').localeCompare(b.lines.join(' '), 'ko')
          : b.createdAt.localeCompare(a.createdAt),
      );

      resolve(results);
    }, 900);
  });
}
