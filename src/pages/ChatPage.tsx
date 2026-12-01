import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Composer } from '../components/Composer';
import { Disclaimer } from '../components/AppShell';
import { useEngine } from '../context/EngineContext';
import { CreditReportAnswer } from '../features/chat/CreditReportAnswer';
import page from './Page.module.css';
import styles from './ChatPage.module.css';

const DEFAULT_QUESTION = '올해 월별 크레딧 사용량으로 보고서 만들어줘';
const DEMO_NOTICE = '데모 화면에서는 크레딧 보고서 예시 답변만 제공해요. "크레딧"이 들어간 질문을 입력해 보세요.';

type Turn =
  | { id: number; role: 'user'; text: string }
  | { id: number; role: 'assistant'; kind: 'credit-report'; time: string }
  | { id: number; role: 'assistant'; kind: 'notice'; text: string; time: string };

const formatTime = (d: Date) =>
  d.toLocaleTimeString('ko-KR', { hour: 'numeric', minute: '2-digit' });

/**
 * Figma light/Chat-CreditReport-Suggest (1142:857)
 * 목업: 첫 질문에는 크레딧 보고서 제안을 답하고, 이후 질문에는 안내 문구를 답한다.
 */
export function ChatPage() {
  const [params] = useSearchParams();
  const { connected } = useEngine();
  const [turns, setTurns] = useState<Turn[]>(() => {
    const question = params.get('q') || DEFAULT_QUESTION;
    const answer: Turn = question.includes('크레딧')
      ? { id: 2, role: 'assistant', kind: 'credit-report', time: '오후 2:53' }
      : { id: 2, role: 'assistant', kind: 'notice', text: DEMO_NOTICE, time: formatTime(new Date()) };
    return [{ id: 1, role: 'user', text: question }, answer];
  });
  const [draft, setDraft] = useState('');
  const [domain, setDomain] = useState('all');
  const scrollRef = useRef<HTMLDivElement>(null);

  // 새 메시지가 생기면 대화 영역 맨 아래로
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [turns.length]);

  const send = (text: string) => {
    const now = formatTime(new Date());
    setTurns((t) => [
      ...t,
      { id: t.length + 1, role: 'user', text },
      text.includes('크레딧')
        ? { id: t.length + 2, role: 'assistant', kind: 'credit-report', time: now }
        : { id: t.length + 2, role: 'assistant', kind: 'notice', text: DEMO_NOTICE, time: now },
    ]);
    setDraft('');
  };

  return (
    <div className={`${page.page} ${styles.chat}`}>
      <div className={styles.conversation} aria-live="polite" ref={scrollRef}>
        {turns.map((turn) =>
          turn.role === 'user' ? (
            <div key={turn.id} className={styles.userTurn}>
              <p className={styles.bubble}>{turn.text}</p>
            </div>
          ) : turn.kind === 'credit-report' ? (
            <CreditReportAnswer key={turn.id} time={turn.time} />
          ) : (
            <article key={turn.id} className={styles.notice}>
              <header>
                <span className={styles.author}>분석 어시스턴트</span>
                <span className={styles.meta}>답변 완료 · {turn.time}</span>
              </header>
              <p>{turn.text}</p>
            </article>
          ),
        )}
      </div>

      <div className={styles.input}>
        <Composer
          value={draft}
          onChange={setDraft}
          domain={domain}
          onDomainChange={setDomain}
          onSubmit={send}
          disabled={!connected}
        />
      </div>

      <Disclaimer className={styles.disclaimer} />
    </div>
  );
}
