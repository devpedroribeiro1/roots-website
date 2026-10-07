import * as React from 'react';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: 'neutral' | 'accent' | 'inverse' | 'success' | 'warning' | 'danger';
}

export declare function Badge(props: BadgeProps): JSX.Element;
