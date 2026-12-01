import type { SVGProps } from 'react';
import type { IconPaths } from './iconPaths';

export type { IconPaths };

type IconProps = Omit<SVGProps<SVGSVGElement>, 'children'> & {
  icon: IconPaths;
  size?: number;
};

/**
 * Figma Icon/* 규격: 14×14 viewBox, stroke 1, 둥근 끝.
 * 색은 currentColor — 부모의 color를 따른다. 장식용이라 기본 aria-hidden.
 */
export function Icon({ icon, size = 14, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 14 14"
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable={false}
      {...rest}
    >
      {icon.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
