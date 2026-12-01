export type IconName =
  | 'chip'
  | 'code'
  | 'globe'
  | 'calendar'
  | 'pin'
  | 'wrench'
  | 'layers'
  | 'compass'
  | 'users'
  | 'arrow-right'
  | 'arrow-up-right'
  | 'check'
  | 'menu'
  | 'close'
  | 'expand';

interface IconProps {
  name: IconName;
  size?: number;
  className?: string;
}

/**
 * Renders uniform 1.5px stroke-weight icons from the shared SVG sprite.
 */
export function Icon({ name, size = 18, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <use href={`./icons.svg#icon-${name}`} />
    </svg>
  );
}
