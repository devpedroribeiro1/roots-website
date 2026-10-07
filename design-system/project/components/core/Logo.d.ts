import * as React from 'react';

export interface LogoProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  /** Lockup colorway. Each asset is a square with its own background. */
  variant?: 'navy-on-lime' | 'lime-on-navy' | 'navy-on-white';
  width?: number;
  /** Prefix to the design-system root, e.g. "../.." when mounted from a nested page. */
  basePath?: string;
}

export declare function Logo(props: LogoProps): JSX.Element;
