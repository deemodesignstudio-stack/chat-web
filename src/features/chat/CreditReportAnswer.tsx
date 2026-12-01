import { useId, useState, type ReactNode } from 'react';
import { Check, FileText, RefreshCw } from '../../components/iconPaths';
import { Button } from '../../components/Button';
import { CREDIT_TOTAL, MONTHLY_CREDITS, formatNumber } from '../../data/mock';
import { CumulativeLineChart, FeatureDonutChart, MonthlyBarChart, TeamBarChart } from './CreditCharts';
import styles from './CreditReportAnswer.module.css';

type ChartOption = {
  id: string;
  title: string;
  caption: string;
  chart: ReactNode;
};

const peak = MONTHLY_CREDITS.reduce((a, b) => (b.value > a.value ? b : a));

const CHART_OPTIONS: ChartOption[] = [
  { id: 'monthly', title: '월별 크레딧 사용량', caption: '막대 그래프 · 1월 ~ 11월', chart: <MonthlyBarChart /> },
  { id: 'cumulative', title: '누적 크레딧 사용 추이', caption: '꺾은선 그래프 · 누적 합계', chart: <CumulativeLineChart /> },
  {
    id: 'feature',
    title: '기능별 크레딧 비중',
    caption: `파이 그래프 · 전체 ${formatNumber(CREDIT_TOTAL)}`,
    chart: <FeatureDonutChart />,
  },
  { id: 'team', title: '팀별 크레딧 사용량', caption: '가로 막대 그래프 · 점선은 팀 평균', chart: <TeamBarChart /> },
];

/** AI 답변: 크레딧 보고서용 그래프 4종 제안 (Figma Chat-CreditReport-Suggest, 2×2 그리드안) */
export function CreditReportAnswer({ time }: { time: string }) {
  const [selected, setSelected] = useState<string | null>(null);
  const [showTable, setShowTable] = useState(false);
  const [version, setVersion] = useState(0);
  const labelId = useId();

  return (
    <article className={styles.turn} aria-label="분석 어시스턴트 답변">
      <header className={styles.header}>
        <span className={styles.author}>분석 어시스턴트</span>
        <span className={styles.meta}>답변 완료 · {time}</span>
      </header>

      <p className={styles.body}>
        2026년 1월부터 11월까지 총 {formatNumber(CREDIT_TOTAL)} 크레딧을 사용했어요. {peak.month} 사용량이{' '}
        {formatNumber(peak.value)}으로 가장 많았어요.
        <br />
        보고서에 넣을 그래프 형태를 골라 주세요.
      </p>

      <section className={styles.suggestions} aria-labelledby={labelId}>
        <h2 id={labelId} className={styles.label}>
          이런 그래프로 보고서를 만들 수 있어요
        </h2>
        <div className={styles.grid} key={version}>
          {CHART_OPTIONS.map((opt) => {
            const isSelected = selected === opt.id;
            return (
              <div key={opt.id} className={[styles.card, isSelected ? styles.cardSelected : ''].join(' ')}>
                <div className={styles.cardHeader}>
                  <div className={styles.cardTitle}>
                    <h3>{opt.title}</h3>
                    <p>{opt.caption}</p>
                  </div>
                  <Button
                    variant={isSelected ? 'main' : 'outlined'}
                    size="small"
                    icon={isSelected ? Check : undefined}
                    label={isSelected ? '선택됨' : '선택'}
                    aria-pressed={isSelected}
                    onClick={() => setSelected(isSelected ? null : opt.id)}
                  />
                </div>
                <div className={styles.chart} role="img" aria-label={`${opt.title} 미리보기`}>
                  {opt.chart}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {showTable && (
        <table className={styles.table}>
          <caption className="sr-only">월별 크레딧 사용량</caption>
          <thead>
            <tr>
              <th scope="col">월</th>
              <th scope="col">사용량</th>
            </tr>
          </thead>
          <tbody>
            {MONTHLY_CREDITS.map((m) => (
              <tr key={m.month}>
                <td>{m.month}</td>
                <td>{formatNumber(m.value)}</td>
              </tr>
            ))}
            <tr>
              <th scope="row">합계</th>
              <td>{formatNumber(CREDIT_TOTAL)}</td>
            </tr>
          </tbody>
        </table>
      )}

      <div className={styles.actions}>
        <Button
          variant="ghost"
          size="small"
          icon={RefreshCw}
          label="다시 답변 받기"
          onClick={() => {
            setSelected(null);
            setVersion((v) => v + 1);
          }}
        />
        <Button
          variant="ghost"
          size="small"
          icon={FileText}
          label={showTable ? '데이터 표 닫기' : '데이터 표로 보기'}
          aria-expanded={showTable}
          onClick={() => setShowTable((s) => !s)}
        />
      </div>
    </article>
  );
}
