import * as React from 'react';

export interface IconProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Lucide icon name in kebab-case, e.g. "arrow-right". */
  name: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | number;
  /** Any CSS color; defaults to currentColor so it inherits text color. */
  color?: string;
}

export declare function Icon(props: IconProps): JSX.Element;
