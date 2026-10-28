import React from 'react';

const TONES = {
  default: { background: 'var(--surface-card)', color: 'var(--text-body)', border: '1px solid var(--border-subtle)' },
  accent: { background: 'var(--lime-500)', color: 'var(--navy-900)', border: '1px solid var(--lime-500)' },
  inverse: { background: 'var(--navy-900)', color: 'var(--white)', border: '1px solid var(--navy-900)' },
  soft: { background: 'var(--lime-100)', color: 'var(--navy-900)', border: '1px solid var(--lime-300)' },
};

const PADS = { sm: 'var(--space-4)', md: 'var(--space-6)', lg: 'var(--space-8)' };

export function Card({ tone = 'default', padding = 'md', elevated, interactive, children, style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  return (
    <div
      onMouseEnter={() => interactive && setHover(true)}
      onMouseLeave={() => interactive && setHover(false)}
      style={{
        borderRadius: 'var(--radius-card)',
        padding: PADS[padding] || PADS.md,
        boxShadow: elevated ? 'var(--shadow-md)' : 'var(--shadow-none)',
        transition: 'transform var(--duration-base) var(--ease-standard), box-shadow var(--duration-base) var(--ease-standard)',
        transform: hover ? 'translateY(var(--hover-lift))' : 'none',
        ...TONES[tone],
        ...(hover ? { boxShadow: 'var(--shadow-lg)' } : null),
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}
