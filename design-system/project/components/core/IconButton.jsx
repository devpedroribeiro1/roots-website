import React from 'react';
import { Icon } from './Icon.jsx';

const SIZES = { sm: 32, md: 40, lg: 48 };

export function IconButton({ icon, label, variant = 'ghost', size = 'md', disabled, style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  const px = SIZES[size] || SIZES.md;
  const skin = {
    primary: { background: 'var(--lime-500)', color: 'var(--navy-900)', border: '1px solid var(--lime-500)' },
    outline: { background: 'transparent', color: 'var(--navy-900)', border: '1px solid var(--border-subtle)' },
    ghost: { background: 'transparent', color: 'var(--navy-900)', border: '1px solid transparent' },
  }[variant];
  return (
    <button
      aria-label={label}
      title={label}
      disabled={disabled}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        width: px, height: px,
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        borderRadius: 'var(--radius-pill)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.4 : 1,
        transition: 'background var(--duration-fast) var(--ease-standard)',
        ...skin,
        ...(hover && !disabled ? { background: variant === 'primary' ? 'var(--lime-600)' : 'var(--gray-100)' } : null),
        ...style,
      }}
      {...rest}
    >
      <Icon name={icon} size={size === 'lg' ? 'lg' : 'md'} />
    </button>
  );
}
