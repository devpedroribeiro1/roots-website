import type { Config } from 'tailwindcss'

/**
 * Mapeamento 1:1 dos tokens do design system (styles/tokens/*.css).
 * Tudo aponta para var(--token); nenhum valor solto. `colors`, `spacing`,
 * `borderRadius`, `boxShadow`, `fontSize` e `fontFamily` substituem os
 * padrões do Tailwind de propósito, para que só existam tokens da marca.
 *
 * Atenção: as chaves de `spacing` seguem o índice da escala do design
 * system (p-5 = --space-5 = 24px), não a escala padrão do Tailwind.
 */
const v = (name: string) => `var(--${name})`

const spacing = Object.fromEntries(
  Array.from({ length: 13 }, (_, i) => [String(i), v(`space-${i}`)]),
)

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      lime: {
        100: v('lime-100'),
        300: v('lime-300'),
        500: v('lime-500'),
        600: v('lime-600'),
        700: v('lime-700'),
      },
      navy: {
        200: v('navy-200'),
        400: v('navy-400'),
        600: v('navy-600'),
        700: v('navy-700'),
        800: v('navy-800'),
        900: v('navy-900'),
      },
      gray: {
        100: v('gray-100'),
        200: v('gray-200'),
        300: v('gray-300'),
        500: v('gray-500'),
        700: v('gray-700'),
      },
      white: v('white'),
      paper: v('paper'),
      black: v('black'),
      success: { 100: v('success-100'), 500: v('success-500') },
      warning: { 100: v('warning-100'), 500: v('warning-500') },
      danger: { 100: v('danger-100'), 500: v('danger-500') },
      info: { 100: v('info-100'), 500: v('info-500') },
      // aliases semânticos
      surface: {
        page: v('surface-page'),
        card: v('surface-card'),
        sunken: v('surface-sunken'),
        inverse: v('surface-inverse'),
        accent: v('surface-accent'),
        'accent-soft': v('surface-accent-soft'),
      },
      heading: v('text-heading'),
      body: v('text-body'),
      muted: v('text-muted'),
      'on-inverse': v('text-on-inverse'),
      'on-accent': v('text-on-accent'),
      link: v('text-link'),
      'link-hover': v('text-link-hover'),
      border: {
        subtle: v('border-subtle'),
        strong: v('border-strong'),
        accent: v('border-accent'),
      },
      focus: v('focus-ring'),
      scrim: v('overlay-scrim'),
    },
    spacing: {
      ...spacing,
      gutter: v('gutter'),
      section: v('section-y'),
      'section-tight': v('section-y-tight'),
      field: v('field-height'),
      control: v('control-height-sm'),
      // altura do cabeçalho fixo: 76px, definida no README do design system
      header: '76px',
      // alturas de botão md/lg, definidas em components/core/Button.jsx (sm = control)
      'btn-md': '44px',
      'btn-lg': '54px',
      px: '1px',
    },
    borderRadius: {
      none: v('radius-none'),
      xs: v('radius-xs'),
      sm: v('radius-sm'),
      md: v('radius-md'),
      lg: v('radius-lg'),
      xl: v('radius-xl'),
      pill: v('radius-pill'),
      button: v('radius-button'),
      card: v('radius-card'),
      input: v('radius-input'),
      media: v('radius-media'),
    },
    borderWidth: {
      DEFAULT: v('border-width'),
      0: '0px',
      strong: v('border-width-strong'),
    },
    boxShadow: {
      none: v('shadow-none'),
      xs: v('shadow-xs'),
      sm: v('shadow-sm'),
      md: v('shadow-md'),
      lg: v('shadow-lg'),
      accent: v('shadow-accent'),
      focus: v('shadow-focus'),
      'inset-hair': v('shadow-inset-hair'),
    },
    fontFamily: {
      display: [v('font-display')],
      heading: [v('font-heading')],
      body: [v('font-body')],
      ui: [v('font-ui')],
      mono: [v('font-mono')],
    },
    fontSize: {
      '2xs': v('text-2xs'),
      xs: v('text-xs'),
      sm: v('text-sm'),
      base: v('text-base'),
      lg: v('text-lg'),
      xl: v('text-xl'),
      '2xl': v('text-2xl'),
      '3xl': v('text-3xl'),
      '4xl': v('text-4xl'),
      '5xl': v('text-5xl'),
      '6xl': v('text-6xl'),
    },
    fontWeight: {
      light: v('weight-light'),
      regular: v('weight-regular'),
      medium: v('weight-medium'),
      semibold: v('weight-semibold'),
      bold: v('weight-bold'),
    },
    lineHeight: {
      tight: v('leading-tight'),
      snug: v('leading-snug'),
      normal: v('leading-normal'),
      relaxed: v('leading-relaxed'),
    },
    letterSpacing: {
      tightest: v('tracking-tightest'),
      tight: v('tracking-tight'),
      normal: v('tracking-normal'),
      wide: v('tracking-wide'),
      widest: v('tracking-widest'),
    },
    transitionDuration: {
      DEFAULT: v('duration-fast'),
      instant: v('duration-instant'),
      fast: v('duration-fast'),
      base: v('duration-base'),
      slow: v('duration-slow'),
    },
    transitionTimingFunction: {
      DEFAULT: v('ease-standard'),
      standard: v('ease-standard'),
      out: v('ease-out'),
      'in-out': v('ease-in-out'),
    },
    maxWidth: {
      container: v('container-max'),
      narrow: v('container-narrow'),
      full: '100%',
      none: 'none',
    },
    screens: {
      // breakpoints de layout, não são tokens visuais
      sm: '640px',
      md: '768px',
      lg: '1024px',
    },
    extend: {
      translate: { lift: v('hover-lift') },
      scale: { press: v('press-scale') },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 80s linear infinite',
      },
    },
  },
  plugins: [],
}

export default config
