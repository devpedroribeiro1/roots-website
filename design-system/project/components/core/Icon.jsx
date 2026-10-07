import React from 'react';

const SIZES = { sm: 16, md: 20, lg: 24, xl: 32 };

export function Icon({ name, size = 'md', color = 'currentColor', strokeWidth, style, ...rest }) {
  const px = typeof size === 'number' ? size : SIZES[size] || SIZES.md;
  const url = `https://unpkg.com/lucide-static@0.454.0/icons/${name}.svg`;
  return (
    <span
      aria-hidden="true"
      data-icon={name}
      style={{
        display: 'inline-block',
        width: px,
        height: px,
        flex: '0 0 auto',
        backgroundColor: color,
        WebkitMaskImage: `url(${url})`,
        maskImage: `url(${url})`,
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
        ...style,
      }}
      {...rest}
    />
  );
}
