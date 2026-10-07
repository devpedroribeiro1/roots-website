import React from 'react';

const SRC = {
  'navy-on-lime': 'assets/logo-navy-on-lime.png',
  'lime-on-navy': 'assets/logo-lime-on-navy.png',
  'navy-on-white': 'assets/logo-navy-on-white.png',
};

export function Logo({ variant = 'navy-on-white', width = 180, basePath = '', style, ...rest }) {
  return (
    <img
      src={(basePath ? basePath.replace(/\/$/, '') + '/' : '') + SRC[variant]}
      alt="Roots Marketing Digital"
      width={width}
      style={{ display: 'block', width, height: 'auto', ...style }}
      {...rest}
    />
  );
}
