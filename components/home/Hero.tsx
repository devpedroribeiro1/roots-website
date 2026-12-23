import Image from 'next/image'
import type { CSSProperties } from 'react'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'
import { getClientes, getHome } from '@/lib/content'
import { HeroBrands } from './HeroBrands'
import { RootFlourish } from './RootFlourish'

const atraso = (ms: number) => ({ '--hero-delay': `${ms}ms` }) as CSSProperties

export async function Hero() {
  const { hero } = getHome()
  const clientes = await getClientes()
  const palavras = hero.destaque.split(' ')
  const ultima = palavras.pop()

  return (
    <section
      aria-labelledby="hero-titulo"
      className="hero-surface on-inverse relative flex min-h-[calc(100svh-76px-20px)] flex-col overflow-hidden text-on-inverse"
    >
      <div className="mx-auto flex w-full max-w-container flex-1 flex-col items-center justify-center px-gutter pb-[clamp(20px,4.5svh,48px)] pt-[clamp(20px,5.6svh,64px)] text-center">
        <Image
          src="/brand/svg/emblema-azul-verde-branco.svg"
          alt=""
          width={680}
          height={670}
          priority
          className="hero-rise h-auto w-[clamp(64px,10svh,96px)] md:w-[clamp(60px,10.5svh,116px)]"
          style={atraso(0)}
        />

        <h1
          id="hero-titulo"
          className="mt-[clamp(12px,2.6svh,24px)] text-balance text-[clamp(2rem,min(6.4vw,7.9svh),4.75rem)] leading-[1.08] tracking-[-0.02em]"
        >
          <span className="hero-rise block" style={atraso(120)}>
            {hero.titulo}
          </span>
          <span className="hero-rise block italic text-lime-500" style={atraso(240)}>
            {palavras.join(' ')}{' '}
            <span className="relative inline-block whitespace-nowrap">
              {ultima}
              <RootFlourish inicio={700} />
            </span>
          </span>
        </h1>

        <p className="hero-rise mt-[clamp(20px,4.6svh,48px)] max-w-[40rem] text-balance text-lg text-navy-200 md:text-xl" style={atraso(360)}>
          {hero.subtitulo}
        </p>

        <div className="hero-rise mt-[clamp(16px,3.6svh,40px)] flex flex-col items-center gap-3" style={atraso(480)}>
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
