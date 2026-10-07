import React from 'react';

export function Tooltip({ content, placement = 'top', children, style, ...rest }) {
  const [open, setOpen] = React.useState(false);
  const pos = {
    top: { bottom: '100%', left: '50%', transform: 'translate(-50%, -8px)' },
    bottom: { top: '100%', left: '50%', transform: 'translate(-50%, 8px)' },
    left: { right: '100%', top: '50%', transform: 'translate(-8px, -50%)' },
    right: { left: '100%', top: '50%', transform: 'translate(8px, -50%)' },
  }[placement];
  return (
    <span
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      style={{ position: 'relative', display: 'inline-flex', ...style }}
      {...rest}
    >
      {children}
      {open && (
        <span
          role="tooltip"
          style={{
            position: 'absolute', zIndex: 50, whiteSpace: 'nowrap',
            padding: '6px 10px',
            background: 'var(--navy-900)', color: 'var(--white)',
            borderRadius: 'var(--radius-sm)',
            fontFamily: 'var(--font-ui)', fontSize: 'var(--text-xs)',
            boxShadow: 'var(--shadow-sm)',
            ...pos,
          }}
        >
          {content}
        </span>
      )}
    </span>
  );
}
