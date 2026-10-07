import * as React from 'react';

export interface DialogProps {
  open?: boolean;
  title?: string;
  description?: string;
  /** Action row, typically two Buttons. */
  footer?: React.ReactNode;
  onClose?: () => void;
  width?: number;
  children?: React.ReactNode;
}

export declare function Dialog(props: DialogProps): JSX.Element | null;
