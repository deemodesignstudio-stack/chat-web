import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ChevronDown, Layers, RefreshCw, Search } from '../components/iconPaths';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import { Select } from '../components/Select';
import { TileCard } from '../components/TileCard';
import { Disclaimer } from '../components/AppShell';
import { useEngine } from '../context/EngineContext';
import {
  DOMAIN_OPTIONS,
  GRAPHS,
  PERIOD_OPTIONS,
  POPULAR_KEYWORDS,
  RECENT_GRAPH_IDS,
  SORT_OPTIONS,
  type GraphItem,
} from '../data/mock';
import { searchGraphs } from '../data/searchGraphs';
import page from './Page.module.css';
import styles from './SearchPage.module.css';

type Status = 'idle' | 'loading' | 'results' | 'empty' | 'error';

const PAGE_SIZE = 8;
const recentGraphs = RECENT_GRAPH_IDS.map((id) => GRAPHS.find((g) => g.id === id)!);

/**
 * Figma light/Search-01 ~ 06
 * idle(기본·입력 중) → loading → results | empty | error
 */
export function SearchPage() {
  const [params, setParams] = useSearchParams();
  const { connected, setConnected } = useEngine();

  const [query, setQuery] = useState(params.get('q') ?? '');
  const [domain, setDomain] = useState<string | null>(params.get('domain'));
  const [period, setPeriod] = useState<string | null>(params.get('period'));
  const [sort, setSort] = useState('latest');
  const [status, setStatus] = useState<Status>('idle');
  const [submitted, setSubmitted] = useState('');
  const [results, setResults] = useState<GraphItem[]>([]);
  const [visible, setVisible] = useState(PAGE_SIZE);
  const requestId = useRef(0);

  const run = useCallback(
    async (q: string, opts?: { engine?: boolean; sort?: string; domain?: string | null; period?: string | null }) => {
      const trimmed = q.trim();
      if (!trimmed) return;
      const d = opts?.domain !== undefined ? opts.domain : domain;
      const p = opts?.period !== undefined ? opts.period : period;
      const id = ++requestId.current;

      setSubmitted(trimmed);
      setStatus('loading');
      setVisible(PAGE_SIZE);
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          next.set('q', trimmed);
          if (d) next.set('domain', d);
          else next.delete('domain');
          if (p) next.set('period', p);
          else next.delete('period');
          return next;
        },
        { replace: true },
      );

      try {
        const found = await searchGraphs(
          { query: trimmed, domain: d, period: p, sort: opts?.sort ?? sort },
          opts?.engine ?? connected,
        );
        if (id !== requestId.current) return;
        setResults(found);
        setStatus(found.length ? 'results' : 'empty');
      } catch {
        if (id !== requestId.current) return;
        setConnected(false);
        setStatus('error');
      }
    },
    [connected, domain, period, setConnected, setParams, sort],
  );

  // URL에 ?q= 가 있으면 진입 시 바로 검색
  useEffect(() => {
    const q = params.get('q');
    if (q) run(q);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    run(query);
  };

  const searchKeyword = (keyword: string) => {
    setQuery(keyword);
    run(keyword);
  };

  const reset = () => {
    requestId.current++;
    setQuery('');
    setDomain(null);
    setPeriod(null);
    setStatus('idle');
    setParams(new URLSearchParams(), { replace: true });
  };

  const retry = () => {
    // 목업: 다시 시도 = 엔진 재연결 후 재검색
    setConnected(true);
    run(submitted || query, { engine: true });
  };

  const changeSort = (value: string) => {
    setSort(value);
    run(submitted, { sort: value });
  };

  const disabled = !connected;
  const loading = status === 'loading';
  const canSearch = !disabled && !loading && query.trim().length > 0;
  // Figma Search-01: 검색어가 비어 있는 기본 상태에서는 카테고리·기간이 검색어 앞에 온다.
  // DOM 순서는 그대로 두고 CSS order로만 바꿔서, 입력 중에도 포커스가 유지되게 한다.
  const isDefaultLayout = status === 'idle' && query.length === 0;

  return (
    <div className={`${page.page} ${styles.search}`}>
      <section aria-labelledby="search-heading">
        <h1 id="search-heading" className={page.heading}>
          무엇을 찾고 계신가요?
        </h1>
        <p className={`${page.subtext} ${styles.subtext}`}>
          키워드나 그래프 이름으로
          <br />
          지난 분석 결과를 찾아보세요
        </p>

        <form
          role="search"
          className={[
            styles.searchBar,
            disabled ? styles.searchBarDisabled : '',
            isDefaultLayout ? styles.searchBarDefault : '',
          ].join(' ')}
          onSubmit={onSubmit}
        >
          <label className={styles.query}>
            <Icon icon={Search} className={styles.queryIcon} />
            <span className="sr-only">검색어</span>
            <input
              type="search"
              value={query}
              placeholder="검색어를 입력하세요"
              disabled={disabled}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <div className={styles.filters}>
            <Select
              label="카테고리"
              icon={Layers}
              options={DOMAIN_OPTIONS}
              value={domain}
              placeholder="카테고리"
              onChange={setDomain}
              disabled={disabled}
            />
            <Select
              label="기간"
              options={PERIOD_OPTIONS}
              value={period}
              placeholder="기간"
              onChange={setPeriod}
              disabled={disabled}
            />
            <Button
              type="submit"
              variant="main"
              label="검색"
              disabled={!canSearch}
              className={styles.searchButton}
            />
          </div>
        </form>
      </section>

      <div className={styles.body} aria-live="polite" aria-busy={loading}>
        {status === 'idle' && (
          <>
            <KeywordSection title="인기 키워드" onPick={searchKeyword} />
            <section className={styles.section}>
              <div className={styles.sectionHeader}>
                <h2 className={page.sectionLabel}>최근에 만든 그래프</h2>
                <Button variant="ghost" size="small" label="전체 보기" className={styles.alignEnd} />
              </div>
              <div className={page.cardGrid}>
                {recentGraphs.map((g) => (
                  <TileCard key={g.id} lines={g.lines} icon={g.icon} />
                ))}
              </div>
            </section>
          </>
        )}

        {loading && (
          <section className={styles.section}>
            <h2 className={page.sectionLabel}>검색하는 중…</h2>
            <div className={page.cardGrid}>
              {Array.from({ length: 4 }, (_, i) => (
                <TileCard key={i} lines={['결과를', '불러오는 중…']} icon={RefreshCw} loading />
              ))}
            </div>
          </section>
        )}

        {status === 'results' && (
          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <h2 className={page.sectionLabel}>검색 결과 {results.length}건</h2>
              <div className={styles.alignEnd}>
                <Select
                  label="정렬"
                  shape="ghost"
                  size="small"
                  alignMenu="end"
                  options={SORT_OPTIONS}
                  value={sort}
                  placeholder="정렬"
                  onChange={changeSort}
                />
              </div>
            </div>
            <div className={page.cardGrid}>
              {results.slice(0, visible).map((g) => (
                <TileCard key={g.id} lines={g.lines} icon={g.icon} />
              ))}
            </div>
            {/* Figma Search-03: 결과 화면에 항상 표시. 더 불러올 결과가 없으면 비활성 */}
            <div className={styles.more}>
              <Button
                variant="ghost"
                size="small"
                label="결과 더 보기"
                trailingIcon={ChevronDown}
                disabled={visible >= results.length}
                title={visible >= results.length ? '모든 결과를 표시했어요' : undefined}
                onClick={() => setVisible((v) => v + PAGE_SIZE)}
              />
            </div>
          </section>
        )}

        {status === 'empty' && (
          <>
            <section className={styles.section}>
              <div className={styles.messageBox}>
                <Icon icon={Search} className={styles.messageIcon} />
                <p className={styles.messageTitle}>‘{submitted}’에 대한 검색 결과가 없어요</p>
                <p className={styles.messageDesc}>
                  철자를 확인하거나 카테고리 · 기간 조건을 넓혀서 다시 검색해 보세요
                </p>
                <Button variant="ghost" size="small" icon={RefreshCw} label="검색 조건 초기화" onClick={reset} />
              </div>
            </section>
            <KeywordSection title="이런 키워드로 찾아보세요" onPick={searchKeyword} />
          </>
        )}

        {status === 'error' && (
          <section className={styles.section}>
            <div className={styles.messageBox} role="alert">
              <Icon icon={RefreshCw} className={styles.messageIcon} />
              <p className={styles.messageTitle}>검색 결과를 불러오지 못했어요</p>
              <p className={styles.messageDesc}>분석 엔진과 연결이 끊겼어요. 잠시 후 다시 시도해 주세요</p>
              <Button variant="main" size="small" icon={RefreshCw} label="다시 시도" onClick={retry} />
            </div>
          </section>
        )}
      </div>

      <Disclaimer className={page.disclaimerFloating} />
    </div>
  );
}

function KeywordSection({ title, onPick }: { title: string; onPick: (keyword: string) => void }) {
  return (
    <section className={styles.section}>
      <h2 className={page.sectionLabel}>{title}</h2>
      <div className={styles.keywords}>
        {POPULAR_KEYWORDS.map((k) => (
          <Button key={k} variant="outlined" size="small" label={k} onClick={() => onPick(k)} />
        ))}
      </div>
    </section>
  );
}
