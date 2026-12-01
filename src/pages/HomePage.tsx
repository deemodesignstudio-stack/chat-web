import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { RefreshCw } from '../components/iconPaths';
import { Button } from '../components/Button';
import { Composer } from '../components/Composer';
import { TileCard } from '../components/TileCard';
import { Disclaimer } from '../components/AppShell';
import { useEngine } from '../context/EngineContext';
import { PROMPT_SUGGESTIONS, USER_NAME } from '../data/mock';
import page from './Page.module.css';
import styles from './HomePage.module.css';

const PAGE_SIZE = 4;

/** Figma light/AImain (4:107) */
export function HomePage() {
  const navigate = useNavigate();
  const { connected } = useEngine();
  const [offset, setOffset] = useState(0);
  const [question, setQuestion] = useState('');
  const [domain, setDomain] = useState('all');

  const suggestions = Array.from(
    { length: PAGE_SIZE },
    (_, i) => PROMPT_SUGGESTIONS[(offset + i) % PROMPT_SUGGESTIONS.length],
  );

  const send = (text: string) => navigate(`/chat?q=${encodeURIComponent(text)}`);

  return (
    <div className={`${page.page} ${styles.home}`}>
      <section className={styles.content} aria-labelledby="home-heading">
        <h1 id="home-heading" className={`${page.heading} ${styles.heading}`}>
          <span className={styles.line1}>
            <span>안녕하세요,</span>
            <span className={styles.name}>{USER_NAME}님</span>
          </span>
          <span className={styles.question}>무엇이 궁금하신가요?</span>
        </h1>

        <p className={`${page.subtext} ${styles.subtext}`}>
          자주 쓰는 질문을 선택하거나
          <br />
          직접 질문을 입력해 보세요
        </p>

        <div className={`${page.cardGrid} ${styles.cards}`}>
          {suggestions.map((s) => (
            <TileCard
              key={s.lines.join(' ')}
              lines={s.lines}
              icon={s.icon}
              disabled={!connected}
              onClick={() => setQuestion(s.lines.join(' '))}
            />
          ))}
        </div>

        <div className={styles.refresh}>
          <Button
            variant="ghost"
            size="small"
            icon={RefreshCw}
            label="추천 질문 새로고침"
            onClick={() => setOffset((o) => (o + PAGE_SIZE) % PROMPT_SUGGESTIONS.length)}
          />
        </div>

        <div className={styles.input}>
          <Composer
            value={question}
            onChange={setQuestion}
            domain={domain}
            onDomainChange={setDomain}
            onSubmit={send}
            disabled={!connected}
          />
        </div>
      </section>

      <Disclaimer className={page.disclaimerFloating} />
    </div>
  );
}
