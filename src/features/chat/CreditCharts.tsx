/*
 * 크레딧 보고서 제안용 미니 차트 4종 (Recharts).
 * Figma light/Chat-CreditReport-Suggest(1142:857)의 막대·꺾은선·도넛·가로 막대를 재현한다.
 * 색은 tokens.css의 --chart-brand-* (brand 불투명도 변형)만 사용한다.
 */
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  type BarShapeProps,
} from 'recharts';
import {
  CREDIT_BY_FEATURE,
  CREDIT_BY_TEAM,
  CREDIT_TOTAL,
  MONTHLY_CREDITS,
  formatNumber,
} from '../../data/mock';
import styles from './CreditCharts.module.css';

const CHART_HEIGHT = 105;
const TICK = { fill: 'var(--foreground-neutral-tertiary)', fontSize: 12, fontWeight: 500 };

/* ── 1. 월별 막대: 폭 8 트랙(높이 80) 안에 막대, 최댓값만 진하게 ── */
export function MonthlyBarChart() {
  const max = Math.max(...MONTHLY_CREDITS.map((m) => m.value));
  return (
    <ResponsiveContainer width="100%" height={CHART_HEIGHT}>
      <BarChart data={MONTHLY_CREDITS} margin={{ top: 0, right: 0, bottom: 0, left: 0 }} barCategoryGap={0}>
        <XAxis
          dataKey="month"
          axisLine={false}
          tickLine={false}
          tick={TICK}
          height={25}
          tickMargin={5}
          interval={0}
        />
        <YAxis hide domain={[0, max]} />
        <Bar
          dataKey="value"
          barSize={8}
          radius={4}
          isAnimationActive={false}
          background={{ fill: 'var(--surface-neutral-tertiary)', radius: 4 }}
        >
          {MONTHLY_CREDITS.map((m) => (
            <Cell key={m.month} fill={m.value === max ? 'var(--chart-brand-60)' : 'var(--chart-brand-25)'} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

/* ── 2. 누적 꺾은선: 점선 가이드 3줄, 끝점 + 합계 라벨, 첫·끝 달만 표시 ── */
export function CumulativeLineChart() {
  let sum = 0;
  const data = MONTHLY_CREDITS.map((m) => ({ month: m.month, value: (sum += m.value) }));
  const last = data.length - 1;

  return (
    <div className={styles.lineWrap}>
      <ResponsiveContainer width="100%" height={CHART_HEIGHT}>
        <LineChart data={data} margin={{ top: 10, right: 0, bottom: 0, left: 0 }}>
          <CartesianGrid
            vertical={false}
            stroke="var(--border-neutral-secondary)"
            strokeDasharray="3 3"
            syncWithTicks
          />
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={TICK}
            height={20}
            ticks={[data[0].month, data[last].month]}
            interval="preserveStartEnd"
            padding={{ left: 0, right: 0 }}
          />
          <YAxis hide domain={[0, CREDIT_TOTAL]} ticks={[0, CREDIT_TOTAL / 2, CREDIT_TOTAL]} />
          <Line
            type="linear"
            dataKey="value"
            stroke="var(--chart-brand-55)"
            strokeWidth={1.5}
            isAnimationActive={false}
            dot={(props) =>
              props.index === last ? (
                <circle key="end" cx={props.cx} cy={props.cy} r={3.5} fill="var(--chart-brand-60)" />
              ) : (
                <g key={props.index} />
              )
            }
            activeDot={false}
          />
        </LineChart>
      </ResponsiveContainer>
      <span className={styles.lineTotal}>{formatNumber(CREDIT_TOTAL)}</span>
    </div>
  );
}

/* ── 3. 기능별 도넛 + 범례 ── */
export function FeatureDonutChart() {
  return (
    <div className={styles.donut}>
      <PieChart width={100} height={100}>
        <Pie
          data={CREDIT_BY_FEATURE}
          dataKey="percent"
          nameKey="name"
          cx="50%"
          cy="50%"
          innerRadius={42}
          outerRadius={50}
          startAngle={90}
          endAngle={-270}
          stroke="none"
          isAnimationActive={false}
        >
          {CREDIT_BY_FEATURE.map((f) => (
            <Cell key={f.name} fill={f.color} />
          ))}
        </Pie>
      </PieChart>
      <ul className={styles.legend}>
        {CREDIT_BY_FEATURE.map((f) => (
          <li key={f.name}>
            <span className={styles.legendDot} style={{ background: f.color }} aria-hidden />
            {f.name} {f.percent}%
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ── 4. 팀별 가로 막대: 6px 트랙 + 막대 + 팀 평균 점선 눈금 ── */
const TEAM_SCALE_MAX = 17500; // 시안 비율(최댓값 막대 ≈ 트랙의 88%)에 맞춘 축 최댓값
const teamAverage = CREDIT_BY_TEAM.reduce((s, t) => s + t.value, 0) / CREDIT_BY_TEAM.length;
const teamMax = Math.max(...CREDIT_BY_TEAM.map((t) => t.value));

function TeamBarShape(props: BarShapeProps) {
  const { x = 0, y = 0, width = 0, height = 0, background, payload } = props as BarShapeProps & {
    payload: { value: number };
  };
  const trackX = background?.x ?? x;
  const trackW = background?.width ?? width;
  const avgX = trackX + (teamAverage / TEAM_SCALE_MAX) * trackW;
  const fill = payload.value === teamMax ? 'var(--chart-brand-55)' : 'var(--chart-brand-28)';
  return (
    <g>
      <rect x={trackX} y={y} width={trackW} height={height} rx={3} fill="var(--surface-neutral-tertiary)" />
      <rect x={x} y={y} width={width} height={height} rx={3} fill={fill} />
      <line
        x1={avgX}
        x2={avgX}
        y1={y - 4}
        y2={y + height + 4}
        stroke="var(--border-neutral-strong)"
        strokeDasharray="1.75 1.75"
      />
    </g>
  );
}

/** 팀명(왼쪽)·값(오른쪽)은 HTML 열로, 막대만 Recharts로 그린다 — 행 높이를 같게 맞춘다. */
export function TeamBarChart() {
  return (
    <div className={styles.team}>
      <ul className={styles.teamLabels} aria-hidden>
        {CREDIT_BY_TEAM.map((t) => (
          <li key={t.team}>{t.team}</li>
        ))}
      </ul>
      <div className={styles.teamBars}>
        <ResponsiveContainer width="100%" height={CHART_HEIGHT}>
          <BarChart
            data={CREDIT_BY_TEAM}
            layout="vertical"
            margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
            barCategoryGap={0}
          >
            <XAxis type="number" hide domain={[0, TEAM_SCALE_MAX]} />
            <YAxis type="category" dataKey="team" hide />
            <Bar dataKey="value" barSize={6} background isAnimationActive={false} shape={TeamBarShape} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <ul className={styles.teamValues} aria-hidden>
        {CREDIT_BY_TEAM.map((t) => (
          <li key={t.team}>{formatNumber(t.value)}</li>
        ))}
      </ul>
    </div>
  );
}
