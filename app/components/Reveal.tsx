import type { ReactNode } from 'react';

type RevealTag = 'div' | 'section' | 'ul' | 'ol' | 'li' | 'article';

export function Reveal({
  children,
  as = 'div',
  stagger = false,
  className = '',
}: {
  children: ReactNode;
  as?: RevealTag;
  /** Staffelt die direkten Kinder statt das Element selbst zu faden. */
  stagger?: boolean;
  className?: string;
}) {
  const Component = as;
  return (
    <Component className={`${stagger ? 'reveal-group' : 'reveal'} ${className}`}>
      {children}
    </Component>
  );
}
