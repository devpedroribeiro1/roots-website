import React from 'react';

export function Tabs({ items = [], value, defaultValue, onChange, style, ...rest }) {
  const isControlled = value !== undefined;
  const [inner, setInner] = React.useState(defaultValue ?? (items[0] && items[0].value));
  const active = isControlled ? value : inner;
  const pick = (v) => { if (!isControlled) setInner(v); onChange && onChange(v); };
  return (
    <div
      role="tablist"
      style={{ display: 'flex', gap: 'var(--space-6)', borderBottom: '1px solid var(--border-subtle)', ...style }}
      {...rest}
    >
      {items.map((it) => {
        const on = it.value === active;
        return (
          <button
            key={it.value}
            role="tab"
            aria-selected={on}
            onClick={() => pick(it.value)}
            style={{
              appearance: 'none', background: 'none', border: 'none',
              padding: '0 0 12px', cursor: 'pointer',
              fontFamily: 'var(--font-ui)', fontSize: 'var(--text-xs)',
              fontWeight: 'var(--weight-semibold)', letterSpacing: 'var(--tracking-wide)',
              textTransform: 'uppercase',
              color: on ? 'var(--navy-900)' : 'var(--text-muted)',
              boxShadow: on ? 'inset 0 -2px 0 var(--navy-900)' : 'none',
              transition: 'color var(--duration-fast) var(--ease-standard)',
            }}
          >
            {it.label}
          </button>
        );
      })}
    </div>
  );
}
