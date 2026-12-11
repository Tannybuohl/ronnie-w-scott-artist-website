import type { DetailedHTMLProps, HTMLAttributes } from 'react';

interface IconifyIconAttributes extends HTMLAttributes<HTMLElement> {
  icon: string;
  width?: string | number;
  height?: string | number;
  inline?: boolean | string;
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'iconify-icon': DetailedHTMLProps<IconifyIconAttributes, HTMLElement>;
    }
  }
}

export {};
