import React from 'react';

const TONES = {
  neutral: { background: 'var(--gray-100)', color: 'var(--navy-800)' },
  accent: { background: 'var(--lime-500)', color: 'var(--navy-900)' },
  inverse: { background: 'var(--navy-900)', color: 'var(--white)' },
  success: { background: 'var(--success-100)', color: 'var(--success-500)' },
  warning: { background: 'var(--warning-100)', color: 'var(--warning-500)' },
  danger: { background: 'var(--danger-100)', color: 'var(--danger-500)' },
};

export function Badge({ tone = 'neutral', children, style, ...rest }) {
  return (
    <span
      style={{
        display: 'inline-flex', alignItems: 'center',
        height: 24, padding: '0 10px',
        borderRadius: 'var(--radius-pill)',
        fontFamily: 'var(--font-ui)', fontSize: 'var(--text-2xs)',
        fontWeight: 'var(--weight-semibold)', letterSpacing: 'var(--tracking-wide)',
        textTransform: 'uppercase',
        ...TONES[tone], ...style,
      }}
      {...rest}
    >
      {children}
    </span>
  );
}
