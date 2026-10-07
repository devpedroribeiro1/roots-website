import React from 'react';
import { Icon } from '../core/Icon.jsx';

export function Checkbox({ label, checked, defaultChecked, disabled, onChange, style, ...rest }) {
  const isControlled = checked !== undefined;
  const [inner, setInner] = React.useState(!!defaultChecked);
  const on = isControlled ? checked : inner;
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
        type="checkbox" checked={on} disabled={disabled}
        onChange={(e) => { if (!isControlled) setInner(e.target.checked); onChange && onChange(e); }}
        style={{ position: 'absolute', opacity: 0, width: 0, height: 0 }}
        {...rest}
      />
      <span
        style={{
          width: 20, height: 20, flex: '0 0 auto',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          borderRadius: 'var(--radius-sm)',
          border: '1px solid ' + (on ? 'var(--navy-900)' : 'var(--border-subtle)'),
          background: on ? 'var(--navy-900)' : 'var(--white)',
          transition: 'background var(--duration-fast) var(--ease-standard)',
        }}
      >
        {on && <Icon name="check" size={14} color="var(--lime-500)" />}
      </span>
      {label}
    </label>
  );
}
