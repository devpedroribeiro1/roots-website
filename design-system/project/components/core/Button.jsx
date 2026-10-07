import React from 'react';
import { Icon } from './Icon.jsx';

const SIZES = {
  sm: { height: 36, padding: '0 18px', fontSize: 'var(--text-xs)' },
  md: { height: 44, padding: '0 24px', fontSize: 'var(--text-sm)' },
  lg: { height: 54, padding: '0 32px', fontSize: 'var(--text-base)' },
};

const VARIANTS = {
  primary: { background: 'var(--lime-500)', color: 'var(--navy-900)', border: '1px solid var(--lime-500)' },
  inverse: { background: 'var(--navy-900)', color: 'var(--white)', border: '1px solid var(--navy-900)' },
  outline: { background: 'transparent', color: 'var(--navy-900)', border: '1px solid var(--navy-900)' },
  ghost: { background: 'transparent', color: 'var(--navy-900)', border: '1px solid transparent' },
};

const HOVER = {
  primary: { background: 'var(--lime-600)', borderColor: 'var(--lime-600)' },
  inverse: { background: 'var(--navy-700)', borderColor: 'var(--navy-700)' },
  outline: { background: 'var(--navy-900)', color: 'var(--white)' },
  ghost: { background: 'var(--gray-100)' },
};

export function Button({
  variant = 'primary', size = 'md', iconLeft, iconRight, fullWidth, disabled,
  children, style, onMouseEnter, onMouseLeave, onMouseDown, onMouseUp, ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);
  const base = VARIANTS[variant] || VARIANTS.primary;
  const s = SIZES[size] || SIZES.md;
  return (
    <button
      disabled={disabled}
      onMouseEnter={(e) => { setHover(true); onMouseEnter && onMouseEnter(e); }}
      onMouseLeave={(e) => { setHover(false); setPress(false); onMouseLeave && onMouseLeave(e); }}
      onMouseDown={(e) => { setPress(true); onMouseDown && onMouseDown(e); }}
      onMouseUp={(e) => { setPress(false); onMouseUp && onMouseUp(e); }}
      style={{
        display: fullWidth ? 'flex' : 'inline-flex',
        width: fullWidth ? '100%' : undefined,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 'var(--space-2)',
        height: s.height,
        padding: s.padding,
        fontSize: s.fontSize,
        fontFamily: 'var(--font-ui)',
        fontWeight: 'var(--weight-semibold)',
        letterSpacing: 'var(--tracking-wide)',
        textTransform: 'uppercase',
        borderRadius: 'var(--radius-button)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.4 : 1,
        transition: 'background var(--duration-fast) var(--ease-standard), color var(--duration-fast) var(--ease-standard), transform var(--duration-instant) var(--ease-standard)',
        transform: press && !disabled ? 'scale(var(--press-scale))' : 'none',
        ...base,
        ...(hover && !disabled ? HOVER[variant] : null),
        ...style,
      }}
      {...rest}
    >
      {iconLeft && <Icon name={iconLeft} size={size === 'lg' ? 'lg' : 'sm'} />}
      {children}
      {iconRight && <Icon name={iconRight} size={size === 'lg' ? 'lg' : 'sm'} />}
    </button>
  );
}
