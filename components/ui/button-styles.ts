export type ButtonVariant = 'primary' | 'inverse' | 'outline' | 'outline-inverse' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'

const base =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-button border font-ui font-semibold uppercase tracking-wide no-underline transition-colors duration-fast ease-standard active:scale-press motion-reduce:active:scale-100'

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-lime-500 border-lime-500 text-navy-900 hover:bg-lime-600 hover:border-lime-600 hover:text-navy-900',
  inverse:
    'bg-navy-900 border-navy-900 text-white hover:bg-navy-700 hover:border-navy-700 hover:text-white',
  outline:
    'bg-transparent border-navy-900 text-navy-900 hover:bg-navy-900 hover:text-white',
  'outline-inverse':
    'bg-transparent border-white text-white hover:bg-white hover:text-navy-900',
  ghost: 'bg-transparent border-transparent text-navy-900 hover:bg-gray-100 hover:text-navy-900',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'h-control px-4 text-xs',
  md: 'h-btn-md px-5 text-sm',
  lg: 'h-btn-lg px-6 text-base',
}

export function buttonClasses(variant: ButtonVariant = 'primary', size: ButtonSize = 'md') {
  return `${base} ${variants[variant]} ${sizes[size]}`
}
