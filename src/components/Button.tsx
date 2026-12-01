import type { ButtonHTMLAttributes, ReactNode } from 'react';
import type { IconPaths } from './iconPaths';
import { Icon } from './Icon';
import styles from './Button.module.css';

export type ButtonVariant = 'main' | 'alternative' | 'outlined' | 'ghost';
export type ButtonSize = 'medium' | 'small';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: IconPaths;
  /** 아이콘만 있는 버튼. 접근성을 위해 label을 aria-label로 쓴다. */
  iconOnly?: boolean;
  label?: string;
  trailingIcon?: IconPaths;
  children?: ReactNode;
};

/** Figma Button 세트(1048:54): Type × Size × State × Icon only */
export function Button({
  variant = 'main',
  size = 'medium',
  icon,
  iconOnly = false,
  label,
  trailingIcon,
  children,
  className,
  type = 'button',
  ...rest
}: ButtonProps) {
  const classes = [
    styles.button,
    styles[variant],
    styles[size],
    iconOnly ? styles.iconOnly : '',
    className ?? '',
  ].join(' ');

  return (
    <button
      type={type}
      className={classes}
      aria-label={iconOnly ? label : undefined}
      {...rest}
    >
      {icon && <Icon icon={icon} />}
      {!iconOnly && (children ?? label)}
      {trailingIcon && <Icon icon={trailingIcon} />}
    </button>
  );
}
