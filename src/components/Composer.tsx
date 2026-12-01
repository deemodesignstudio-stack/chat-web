import { useId, type FormEvent, type KeyboardEvent } from 'react';
import { ArrowRight, CirclePlus, Image, Layers } from './iconPaths';
import { Button } from './Button';
import { Select } from './Select';
import { DOMAIN_OPTIONS } from '../data/mock';
import styles from './Composer.module.css';

export const COMPOSER_MAX_LENGTH = 1000;

type ComposerProps = {
  value: string;
  onChange: (value: string) => void;
  domain: string;
  onDomainChange: (value: string) => void;
  onSubmit: (value: string) => void;
  disabled?: boolean;
};

/** Figma Field/Composer(1077:156) */
export function Composer({
  value,
  onChange,
  domain,
  onDomainChange,
  onSubmit,
  disabled = false,
}: ComposerProps) {
  const inputId = useId();
  const canSend = !disabled && value.trim().length > 0;

  const submit = (e?: FormEvent) => {
    e?.preventDefault();
    if (canSend) onSubmit(value.trim());
  };

  // Enter = 전송, Shift+Enter = 줄바꿈 (한글 조합 중에는 무시)
  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) submit(e);
  };

  return (
    <form
      className={[styles.composer, disabled ? styles.disabled : ''].join(' ')}
      onSubmit={submit}
    >
      <div className={styles.topRow}>
        <label htmlFor={inputId} className="sr-only">
          질문 입력
        </label>
        <textarea
          id={inputId}
          className={styles.input}
          placeholder="무엇이든 물어보세요...."
          value={value}
          maxLength={COMPOSER_MAX_LENGTH}
          rows={2}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={onKeyDown}
        />
        <Select
          label="질문 범위"
          shape="pill"
          alignMenu="end"
          icon={Layers}
          options={DOMAIN_OPTIONS}
          value={domain}
          placeholder="전체 도메인"
          onChange={onDomainChange}
          disabled={disabled}
        />
      </div>

      <div className={styles.bottomRow}>
        <div className={styles.actions}>
          <Button variant="ghost" size="small" icon={CirclePlus} label="파일 첨부" disabled={disabled} />
          <Button variant="ghost" size="small" icon={Image} label="이미지 첨부" disabled={disabled} />
        </div>
        <div className={styles.send}>
          <span className={styles.counter} aria-live="polite">
            {value.length}/{COMPOSER_MAX_LENGTH}
          </span>
          <Button
            type="submit"
            variant="main"
            iconOnly
            icon={ArrowRight}
            label="전송"
            disabled={disabled}
            aria-disabled={!canSend}
            className={styles.sendButton}
          />
        </div>
      </div>
    </form>
  );
}
