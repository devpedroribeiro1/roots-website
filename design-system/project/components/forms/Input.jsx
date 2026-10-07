import React from 'react';
import { Icon } from '../core/Icon.jsx';

const labelStyle = {
  display: 'block',
  fontFamily: 'var(--font-ui)',
  fontSize: 'var(--text-xs)',
  fontWeight: 'var(--weight-semibold)',
  letterSpacing: 'var(--tracking-wide)',
  textTransform: 'uppercase',
  color: 'var(--text-muted)',
  marginBottom: 'var(--space-2)',
};
const helpStyle = {
  fontFamily: 'var(--font-ui)',
  fontSize: 'var(--text-xs)',
  marginTop: 'var(--space-2)',
};

export function Input({ label, hint, error, iconLeft, disabled, style, id, ...rest }) {
  const [focus, setFocus] = React.useState(false);
  const uid = id || React.useId();
  return (
    <div style={{ width: '100%' }}>
      {label && <label htmlFor={uid} style={labelStyle}>{label}</label>}
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        {iconLeft && (
          <span style={{ position: 'absolute', left: 14, color: 'var(--text-muted)', display: 'flex' }}>
            <Icon name={iconLeft} size="sm" />
          </span>
        )}
        <input
          id={uid}
          disabled={disabled}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          style={{
            width: '100%',
            height: 'var(--field-height)',
            padding: iconLeft ? '0 16px 0 40px' : '0 16px',
            fontFamily: 'var(--font-ui)',
            fontSize: 'var(--text-sm)',
            color: 'var(--text-body)',
            background: disabled ? 'var(--gray-100)' : 'var(--white)',
            border: '1px solid ' + (error ? 'var(--danger-500)' : focus ? 'var(--navy-900)' : 'var(--border-subtle)'),
            borderRadius: 'var(--radius-input)',
            outline: 'none',
            boxShadow: focus && !error ? 'var(--shadow-focus)' : 'none',
            transition: 'border-color var(--duration-fast) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard)',
            ...style,
          }}
          {...rest}
        />
      </div>
      {(error || hint) && (
        <div style={{ ...helpStyle, color: error ? 'var(--danger-500)' : 'var(--text-muted)' }}>{error || hint}</div>
      )}
    </div>
  );
}
