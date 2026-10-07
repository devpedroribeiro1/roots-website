import Link from 'next/link'
import type { ReactNode } from 'react'
import { buttonClasses, type ButtonSize, type ButtonVariant } from './button-styles'
import { Icon, type IconName } from './Icon'

type Props = {
  href: string
  variant?: ButtonVariant
  size?: ButtonSize
  iconRight?: IconName
  children: ReactNode
}

export function ButtonLink({ href, variant, size, iconRight, children }: Props) {
  return (
    <Link href={href} className={buttonClasses(variant, size)}>
      {children}
      {iconRight && <Icon name={iconRight} size={size === 'lg' ? 'lg' : 'sm'} />}
    </Link>
  )
}
