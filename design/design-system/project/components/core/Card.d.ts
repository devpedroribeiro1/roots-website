import * as React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: 'default' | 'accent' | 'inverse' | 'soft';
  padding?: 'sm' | 'md' | 'lg';
  /** Adds the md shadow at rest. */
  elevated?: boolean;
  /** Enables the 2px hover lift. Use only when the whole card is clickable. */
  interactive?: boolean;
}

export declare function Card(props: CardProps): JSX.Element;
