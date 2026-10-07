import Image from 'next/image'

const SRC = {
  'navy-on-white': '/brand/webp/navy-no-bg.webp',
  'lime-on-navy': '/brand/webp/lime-no-bg.webp',
} as const

/** Lockup da marca; use `lime-on-navy` sobre fundo navy e `navy-on-white` sobre papel. */
export function Logo({ variant }: { variant: keyof typeof SRC }) {
  return (
    <span className="logo-crop">
      <Image src={SRC[variant]} alt="Roots Marketing Digital" width={432} height={432} quality={90} />
    </span>
  )
}
