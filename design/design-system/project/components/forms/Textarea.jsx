import React from 'react';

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

export function Textarea({ label, hint, error, rows = 4, disabled, style, id, ...rest }) {
  const [focus, setFocus] = React.useState(false);
  const uid = id || React.useId();
  return (
    <div style={{ width: '100%' }}>
      {label && <label htmlFor={uid} style={labelStyle}>{label}</label>}
      <textarea
        id={uid}
        rows={rows}
        disabled={disabled}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        style={{
          width: '100%',
          padding: '12px 16px',
          fontFamily: 'var(--font-ui)',
          fontSize: 'var(--text-sm)',
          lineHeight: 'var(--leading-normal)',
          color: 'var(--text-body)',
          background: disabled ? 'var(--gray-100)' : 'var(--white)',
          border: '1px solid ' + (error ? 'var(--danger-500)' : focus ? 'var(--navy-900)' : 'var(--border-subtle)'),
          borderRadius: 'var(--radius-input)',
          outline: 'none',
          resize: 'vertical',
          boxShadow: focus && !error ? 'var(--shadow-focus)' : 'none',
          ...style,
        }}
        {...rest}
      />
      {(error || hint) && (
        <div style={{ ...helpStyle, color: error ? 'var(--danger-500)' : 'var(--text-muted)' }}>{error || hint}</div>
      )}
    </div>
  );
}
