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

export function Select({ label, hint, error, options = [], disabled, style, id, ...rest }) {
  const [focus, setFocus] = React.useState(false);
  const uid = id || React.useId();
  return (
    <div style={{ width: '100%' }}>
      {label && <label htmlFor={uid} style={labelStyle}>{label}</label>}
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        <select
          id={uid}
          disabled={disabled}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          style={{
            width: '100%',
            height: 'var(--field-height)',
            padding: '0 40px 0 16px',
            fontFamily: 'var(--font-ui)',
            fontSize: 'var(--text-sm)',
            color: 'var(--text-body)',
            background: disabled ? 'var(--gray-100)' : 'var(--white)',
            border: '1px solid ' + (error ? 'var(--danger-500)' : focus ? 'var(--navy-900)' : 'var(--border-subtle)'),
            borderRadius: 'var(--radius-input)',
            appearance: 'none',
            outline: 'none',
            cursor: disabled ? 'not-allowed' : 'pointer',
            ...style,
          }}
          {...rest}
        >
          {options.map((o) => {
            const value = typeof o === 'string' ? o : o.value;
            const text = typeof o === 'string' ? o : o.label;
            return <option key={value} value={value}>{text}</option>;
          })}
        </select>
        <span style={{ position: 'absolute', right: 14, pointerEvents: 'none', display: 'flex', color: 'var(--text-muted)' }}>
          <Icon name="chevron-down" size="sm" />
        </span>
      </div>
      {(error || hint) && (
        <div style={{ ...helpStyle, color: error ? 'var(--danger-500)' : 'var(--text-muted)' }}>{error || hint}</div>
      )}
    </div>
  );
}
