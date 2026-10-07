import React from 'react';

export function Radio({ label, checked, disabled, onChange, name, value, style, ...rest }) {
  return (
    <label
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 'var(--space-3)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.45 : 1,
        fontFamily: 'var(--font-ui)', fontSize: 'var(--text-sm)', color: 'var(--text-body)',
        ...style,
      }}
    >
      <input
        type="radio" name={name} value={value} checked={checked} disabled={disabled} onChange={onChange}
        style={{ position: 'absolute', opacity: 0, width: 0, height: 0 }}
        {...rest}
      />
      <span
        style={{
          width: 20, height: 20, flex: '0 0 auto',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          borderRadius: 'var(--radius-pill)',
          border: '1px solid ' + (checked ? 'var(--navy-900)' : 'var(--border-subtle)'),
          background: 'var(--white)',
        }}
      >
        {checked && <span style={{ width: 10, height: 10, borderRadius: 'var(--radius-pill)', background: 'var(--navy-900)' }} />}
      </span>
      {label}
    </label>
  );
}
