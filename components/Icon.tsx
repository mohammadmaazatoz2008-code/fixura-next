import { ICONS, type IconName } from './icons';

export type { IconName };

/** One line icon from the sprite in the root layout. Decorative: hidden from screen readers. */
export function Icon({ name, className = '' }: { name: IconName; className?: string }) {
  return (
    <svg className={`ic ${className}`} aria-hidden="true">
      <use href={`#i-${name}`} />
    </svg>
  );
}

/** All icons as <symbol>s, rendered once so <Icon> can point at them. */
export function IconSprite() {
  const symbols = Object.entries(ICONS)
    .map(([id, body]) => `<symbol id="i-${id}" viewBox="0 0 24 24">${body}</symbol>`)
    .join('');
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="absolute size-0 overflow-hidden"
      dangerouslySetInnerHTML={{ __html: symbols }}
    />
  );
}
