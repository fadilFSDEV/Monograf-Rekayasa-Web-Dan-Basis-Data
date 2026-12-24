import type { PointerEvent, ReactNode } from 'react';

type SpotlightTag = 'div' | 'article' | 'a';

interface SpotlightCardProps {
  as?: SpotlightTag;
  href?: string;
  className?: string;
  children: ReactNode;
}

function handlePointerMove(event: PointerEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  event.currentTarget.style.setProperty('--spot-x', `${x}px`);
  event.currentTarget.style.setProperty('--spot-y', `${y}px`);
}

export function SpotlightCard({
  as = 'div',
  href,
  className = '',
  children,
}: SpotlightCardProps) {
  const combinedClass = `spotlight-card ${className}`;

  if (as === 'a') {
    return (
      <a
        href={href}
        onPointerMove={handlePointerMove}
        className={combinedClass}
      >
        {children}
      </a>
    );
  }

  if (as === 'article') {
    return (
      <article onPointerMove={handlePointerMove} className={combinedClass}>
        {children}
      </article>
    );
  }

  return (
    <div onPointerMove={handlePointerMove} className={combinedClass}>
      {children}
    </div>
  );
}
