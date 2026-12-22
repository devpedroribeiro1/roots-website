import Image from 'next/image'
import type { CSSProperties } from 'react'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'
import { getClientes, getHome } from '@/lib/content'
import { HeroBrands } from './HeroBrands'

const atraso = (ms: number) => ({ '--hero-delay': `${ms}ms` }) as CSSProperties

/** Traço de raiz desenhado sob a última palavra do destaque: um fio principal e duas radículas. */
function TracoRaiz() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 24"
      preserveAspectRatio="none"
      className="hero-root pointer-events-none absolute left-0 top-[92%] h-[0.34em] w-full overflow-visible text-lime-500"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
    >
      <path pathLength={1} vectorEffect="non-scaling-stroke" strokeWidth={2.5} d="M3 9 C 40 4, 78 13, 118 8 S 176 5, 197 10" />
      <path pathLength={1} vectorEffect="non-scaling-stroke" strokeWidth={1.75} d="M82 10 C 89 14, 95 18, 108 21" />
      <path pathLength={1} vectorEffect="non-scaling-stroke" strokeWidth={1.75} d="M150 7 C 156 11, 161 15, 172 17" />
    </svg>
  )
}

export async function Hero() {
  const { hero } = getHome()
  const clientes = await getClientes()
  const palavras = hero.destaque.split(' ')
  const ultima = palavras.pop()

  return (
    <section
      aria-labelledby="hero-titulo"
      className="hero-surface on-inverse relative flex min-h-[calc(100svh-76px)] flex-col overflow-hidden text-on-inverse"
    >
      <div className="mx-auto flex w-full max-w-container flex-1 flex-col items-center justify-center px-gutter pb-8 pt-8 text-center md:pt-9">
        <Image
          src="/brand/svg/emblema-azul-verde-branco.svg"
          alt=""
          width={680}
          height={670}
          priority
          className="hero-rise h-auto w-[96px] md:w-[116px]"
          style={atraso(0)}
        />

        <h1
          id="hero-titulo"
          className="mt-6 text-balance text-[clamp(2.125rem,6.4vw,4.75rem)] leading-[1.08] tracking-[-0.02em]"
        >
          <span className="hero-rise block" style={atraso(120)}>
            {hero.titulo}
          </span>
          <span className="hero-rise block italic text-lime-500" style={atraso(240)}>
            {palavras.join(' ')}{' '}
            <span className="relative inline-block whitespace-nowrap">
              {ultima}
              <TracoRaiz />
            </span>
          </span>
        </h1>

        <p className="hero-rise mt-6 max-w-[40rem] text-balance text-lg text-navy-200 md:text-xl" style={atraso(360)}>
          {hero.subtitulo}
        </p>

        <div className="hero-rise mt-7 flex flex-col items-center gap-3" style={atraso(480)}>
          <WhatsAppButton origem="inicio:hero" variant="primary" size="lg" icon="phone">
            {hero.cta}
          </WhatsAppButton>
          <p className="text-sm text-navy-200">{hero.ctaNota}</p>
        </div>
      </div>

      {clientes.length > 0 && <HeroBrands clientes={clientes} rotulo={hero.marcas} />}
    </section>
  )
}
