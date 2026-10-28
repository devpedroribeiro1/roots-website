import * as React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  /** Helper text below the field. */
  hint?: string;
  /** Error message; replaces the hint and turns the border red. */
  error?: string;
  /** Lucide icon name rendered inside the field, left side. */
  iconLeft?: string;
}

export declare function Input(props: InputProps): JSX.Element;
