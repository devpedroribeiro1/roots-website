import React from 'react';
import { Icon } from './Icon.jsx';

export function Tag({ children, selected, onRemove, onClick, style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  return (
    <span
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)',
        height: 32, padding: onRemove ? '0 8px 0 14px' : '0 14px',
        borderRadius: 'var(--radius-pill)',
        border: '1px solid ' + (selected ? 'var(--navy-900)' : 'var(--border-subtle)'),
        background: selected ? 'var(--navy-900)' : (hover ? 'var(--gray-100)' : 'transparent'),
        color: selected ? 'var(--white)' : 'var(--navy-800)',
        fontFamily: 'var(--font-ui)', fontSize: 'var(--text-xs)', fontWeight: 'var(--weight-medium)',
        cursor: onClick ? 'pointer' : 'default',
        transition: 'background var(--duration-fast) var(--ease-standard)',
        ...style,
      }}
      {...rest}
    >
      {children}
      {onRemove && (
        <span
          role="button"
          aria-label="Remover"
          onClick={(e) => { e.stopPropagation(); onRemove(e); }}
          style={{ display: 'inline-flex', cursor: 'pointer', opacity: 0.6 }}
        >
          <Icon name="x" size={14} />
        </span>
      )}
    </span>
  );
}
