import * as React from 'react';

export interface ToastProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: 'neutral' | 'success' | 'warning' | 'danger';
  title?: string;
  message?: string;
  onDismiss?: () => void;
}

export declare function Toast(props: ToastProps): JSX.Element;
