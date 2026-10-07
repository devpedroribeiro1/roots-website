import React from 'react';
import { Icon } from '../core/Icon.jsx';

const TONES = {
  neutral: { icon: 'info', accent: 'var(--lime-500)' },
  success: { icon: 'check-circle', accent: 'var(--success-500)' },
  warning: { icon: 'alert-triangle', accent: 'var(--warning-500)' },
  danger: { icon: 'alert-circle', accent: 'var(--danger-500)' },
};

export function Toast({ tone = 'neutral', title, message, onDismiss, style, ...rest }) {
  const t = TONES[tone] || TONES.neutral;
  return (
    <div
      role="status"
      style={{
        display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)',
        minWidth: 300, maxWidth: 420,
        padding: 'var(--space-4)',
        background: 'var(--navy-900)', color: 'var(--white)',
        borderRadius: 'var(--radius-md)',
        boxShadow: 'var(--shadow-lg)',
        fontFamily: 'var(--font-ui)', fontSize: 'var(--text-sm)',
        ...style,
      }}
      {...rest}
    >
      <Icon name={t.icon} size="md" color={t.accent} />
      <div style={{ flex: 1 }}>
        {title && <div style={{ fontWeight: 'var(--weight-semibold)', marginBottom: 2 }}>{title}</div>}
        {message && <div style={{ color: 'var(--navy-200)' }}>{message}</div>}
      </div>
      {onDismiss && (
        <span onClick={onDismiss} role="button" aria-label="Fechar" style={{ cursor: 'pointer', opacity: 0.6, display: 'flex' }}>
          <Icon name="x" size="sm" />
        </span>
      )}
    </div>
  );
}
