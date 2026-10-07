import React from 'react';

export function Switch({ label, checked, defaultChecked, disabled, onChange, style, ...rest }) {
  const isControlled = checked !== undefined;
  const [inner, setInner] = React.useState(!!defaultChecked);
  const on = isControlled ? checked : inner;
  return (
    <label
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 'var(--space-3)',
        cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.45 : 1,
        fontFamily: 'var(--font-ui)', fontSize: 'var(--text-sm)', color: 'var(--text-body)', ...style,
      }}
    >
      <input
        type="checkbox" role="switch" checked={on} disabled={disabled}
        onChange={(e) => { if (!isControlled) setInner(e.target.checked); onChange && onChange(e); }}
        style={{ position: 'absolute', opacity: 0, width: 0, height: 0 }}
        {...rest}
      />
      <span
        style={{
          width: 44, height: 24, flex: '0 0 auto', padding: 2,
          borderRadius: 'var(--radius-pill)',
          background: on ? 'var(--navy-900)' : 'var(--gray-300)',
          transition: 'background var(--duration-base) var(--ease-standard)',
          display: 'inline-flex', alignItems: 'center',
        }}
      >
        <span
          style={{
            width: 20, height: 20, borderRadius: 'var(--radius-pill)',
            background: on ? 'var(--lime-500)' : 'var(--white)',
            transform: on ? 'translateX(20px)' : 'translateX(0)',
            transition: 'transform var(--duration-base) var(--ease-standard)',
            boxShadow: 'var(--shadow-xs)',
          }}
        />
      </span>
      {label}
    </label>
  );
}
