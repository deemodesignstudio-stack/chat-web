import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { ChevronDown, type IconPaths } from './iconPaths';
import { Icon } from './Icon';
import styles from './Select.module.css';

export type SelectOption = { value: string; label: string };

type SelectProps = {
  label: string; // 접근성 이름
  options: SelectOption[];
  value: string | null;
  placeholder: string;
  onChange: (value: string) => void;
  icon?: IconPaths;
  disabled?: boolean;
  size?: 'medium' | 'small';
  /** control = 반경 14 (검색바), pill = 반경 full (Composer Scope), ghost = 배경 없음 (정렬) */
  shape?: 'control' | 'pill' | 'ghost';
  /** 메뉴를 트리거 오른쪽 끝에 맞춘다 */
  alignMenu?: 'start' | 'end';
};

/** Figma Field/Select(1090:352) + Menu/List(1086:327) */
export function Select({
  label,
  options,
  value,
  placeholder,
  onChange,
  icon,
  disabled = false,
  size = 'medium',
  shape = 'control',
  alignMenu = 'start',
}: SelectProps) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const selected = options.find((o) => o.value === value) ?? null;

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  const openMenu = () => {
    const idx = options.findIndex((o) => o.value === value);
    setActiveIndex(idx >= 0 ? idx : 0);
    setOpen(true);
  };

  const choose = (opt: SelectOption) => {
    onChange(opt.value);
    setOpen(false);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (disabled) return;
    if (!open && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      e.preventDefault();
      openMenu();
      return;
    }
    if (!open) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % options.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => (i - 1 + options.length) % options.length);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      choose(options[activeIndex]);
    } else if (e.key === 'Escape' || e.key === 'Tab') {
      setOpen(false);
    }
  };

  const triggerClass = [
    styles.trigger,
    styles[size],
    styles[shape],
    open ? styles.open : '',
    selected ? styles.hasValue : '',
  ].join(' ');

  return (
    <div className={styles.root} ref={rootRef} onKeyDown={onKeyDown}>
      <button
        type="button"
        className={triggerClass}
        disabled={disabled}
        aria-label={selected ? `${label}: ${selected.label}` : label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        onClick={() => (open ? setOpen(false) : openMenu())}
      >
        {icon && <Icon icon={icon} />}
        <span className={styles.value}>{selected?.label ?? placeholder}</span>
        <Icon icon={ChevronDown} />
      </button>

      {open && (
        <ul
          id={listId}
          role="listbox"
          aria-label={label}
          className={[styles.menu, styles[`menu-${size}`], alignMenu === 'end' ? styles.menuEnd : ''].join(' ')}
          aria-activedescendant={`${listId}-${activeIndex}`}
        >
          {options.map((opt, i) => (
            <li
              key={opt.value}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={opt.value === value}
              className={[
                styles.item,
                opt.value === value ? styles.selected : '',
                i === activeIndex ? styles.active : '',
              ].join(' ')}
              onPointerEnter={() => setActiveIndex(i)}
              onClick={() => choose(opt)}
            >
              {opt.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
