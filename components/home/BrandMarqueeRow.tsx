'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { Cliente } from '@/lib/types'

/** Cada metade da faixa precisa ser mais larga que a área visível (max-w-narrow) para o loop não mostrar vão. */
const LOGOS_POR_METADE = 8
/** Constante de tempo (s) da volta ao fluxo depois de solta: quanto menor, mais rápido ela retoma. */
const RETORNO = 0.3
/** Fração da velocidade do gesto que a faixa herda ao ser solta. */
const IMPULSO = 0.35
/** Teto da velocidade herdada do arraste, em px/s. */
const VELOCIDADE_MAX = 700

type Amostra = { x: number; t: number }

/**
 * Faixa de logos em loop contínuo. Anda sozinha a `velocidade` px/s; pode ser
 * arrastada para os dois lados e, ao ser solta, conserva o impulso do gesto e
 * desacelera suavemente até o fluxo normal. Sem movimento automático para quem
 * pede movimento reduzido; o arraste continua funcionando.
 */
/** Só o que a faixa usa: o objeto inteiro do cliente (com depoimento) iria serializado no HTML. */
export type MarcaFaixa = Pick<Cliente, 'slug' | 'nome' | 'logo'>

type Faixa = { clientes: MarcaFaixa[]; velocidade: number }

/**
 * As faixas e o botão que pausa todas juntas (WCAG 2.2.2). O botão fica no canto
 * direito, fora da máscara que esmaece os logos, e some para quem pede movimento
 * reduzido, porque as faixas já estão paradas.
 */
export function FaixasDeMarcas({ faixas, children }: { faixas: Faixa[]; children?: ReactNode }) {
  const [pausada, setPausada] = useState(false)
  return (
    <div className="relative mx-auto w-full max-w-narrow">
      <button
        type="button"
        aria-label={pausada ? 'Continuar faixa de marcas' : 'Pausar faixa de marcas'}
        onClick={() => setPausada((p) => !p)}
        className="group absolute right-2 top-1/2 z-10 flex h-btn-md w-[44px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-pill border-0 bg-transparent p-0 motion-reduce:hidden"
      >
        <span className="flex h-[28px] w-[28px] items-center justify-center rounded-pill border border-navy-600 bg-navy-900 text-navy-200 transition-colors duration-base ease-standard group-hover:border-navy-200 group-hover:text-white">
          <svg aria-hidden="true" focusable="false" width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
            {pausada ? <path d="M2.5 1v8L9 5z" /> : <path d="M2 1h2v8H2zM6 1h2v8H6z" />}
          </svg>
        </span>
      </button>
      <div className="hero-marquee relative flex w-full flex-col gap-[clamp(12px,2.6svh,24px)] overflow-hidden">
        {faixas.map((f) => (
          <BrandMarqueeRow key={f.velocidade} {...f} pausada={pausada} />
        ))}
        {children}
      </div>
    </div>
  )
}

export function BrandMarqueeRow({ clientes, velocidade, pausada = false }: Faixa & { pausada?: boolean }) {
  const trilhoRef = useRef<HTMLUListElement>(null)
  // lida a cada quadro: pausar só desacelera a faixa, sem perder a posição nem o arraste
  const pausadaRef = useRef(pausada)

  useEffect(() => {
    pausadaRef.current = pausada
  }, [pausada])

  useEffect(() => {
    const trilho = trilhoRef.current
    if (!trilho) return

    const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)')
    const base = () => (reduzir.matches || pausadaRef.current ? 0 : velocidade)

    let metade = trilho.scrollWidth / 2
    let posicao = 0
    let vel = base()
    let arrastando = false
    let inicioPonteiro = 0
    let inicioPosicao = 0
    let amostras: Amostra[] = []
    let visivel = true
    let quadro = 0
    let anterior = performance.now()

    // mantém a posição sempre em (-metade, 0], onde o loop é imperceptível
    const normalizar = (x: number) => (metade > 0 ? ((x % metade) - metade) % metade : 0)
    const aplicar = () => {
      trilho.style.transform = `translate3d(${posicao}px, 0, 0)`
    }

    const passo = (agora: number) => {
      const dt = Math.min((agora - anterior) / 1000, 0.05)
      anterior = agora
      if (!arrastando) {
        vel += (base() - vel) * (1 - Math.exp(-dt / RETORNO))
        posicao = normalizar(posicao + vel * dt)
        aplicar()
      }
      quadro = visivel ? requestAnimationFrame(passo) : 0
    }

    const iniciar = () => {
      if (quadro) return
      anterior = performance.now()
      quadro = requestAnimationFrame(passo)
    }

    const aoPressionar = (e: PointerEvent) => {
      if (e.button !== 0) return
      arrastando = true
      inicioPonteiro = e.clientX
      inicioPosicao = posicao
      amostras = [{ x: e.clientX, t: e.timeStamp }]
      try {
        trilho.setPointerCapture(e.pointerId)
      } catch {
        // ponteiro já liberado pelo navegador: o arraste segue sem captura
      }
      trilho.dataset.arrastando = ''
    }

    const aoMover = (e: PointerEvent) => {
      if (!arrastando) return
      posicao = normalizar(inicioPosicao + (e.clientX - inicioPonteiro))
      aplicar()
      amostras.push({ x: e.clientX, t: e.timeStamp })
      // só o último trecho do gesto define o impulso
      while (amostras.length > 2 && e.timeStamp - amostras[0]!.t > 100) amostras.shift()
    }

    const aoSoltar = (e: PointerEvent) => {
      if (!arrastando) return
      arrastando = false
      delete trilho.dataset.arrastando
      if (trilho.hasPointerCapture(e.pointerId)) trilho.releasePointerCapture(e.pointerId)
      const primeira = amostras[0]
      const ultima = amostras[amostras.length - 1]
      const dt = primeira && ultima ? (ultima.t - primeira.t) / 1000 : 0
      // gesto parado antes de soltar não carrega impulso
      const parado = ultima ? e.timeStamp - ultima.t > 80 : true
      const impulso = dt > 0 && !parado ? (ultima!.x - primeira!.x) / dt : 0
      // toque sem deslocamento (clique, ou rolagem vertical no celular) não interrompe o fluxo
      const moveu = Math.abs(e.clientX - inicioPonteiro) > 3
      vel = moveu ? Math.max(-VELOCIDADE_MAX, Math.min(VELOCIDADE_MAX, impulso * IMPULSO)) : base()
      anterior = performance.now()
    }

    const medir = new ResizeObserver(() => {
      metade = trilho.scrollWidth / 2
      posicao = normalizar(posicao)
      aplicar()
    })
    medir.observe(trilho)

    // fora da tela, a faixa não consome quadros
    const observador = new IntersectionObserver(([entrada]) => {
      visivel = Boolean(entrada?.isIntersecting)
      if (visivel) iniciar()
    })
    observador.observe(trilho)

    trilho.addEventListener('pointerdown', aoPressionar)
    trilho.addEventListener('pointermove', aoMover)
    trilho.addEventListener('pointerup', aoSoltar)
    trilho.addEventListener('pointercancel', aoSoltar)
    iniciar()

    return () => {
      cancelAnimationFrame(quadro)
      medir.disconnect()
      observador.disconnect()
      trilho.removeEventListener('pointerdown', aoPressionar)
      trilho.removeEventListener('pointermove', aoMover)
      trilho.removeEventListener('pointerup', aoSoltar)
      trilho.removeEventListener('pointercancel', aoSoltar)
    }
  }, [velocidade])

  const repeticoes = Math.max(1, Math.ceil(LOGOS_POR_METADE / clientes.length))
  const metade = Array.from({ length: repeticoes }, () => clientes).flat()
  const itens = [...metade, ...metade]

  return (
    <ul ref={trilhoRef} className="hero-marquee-track m-0 flex w-max list-none items-center p-0">
      {itens.map((c, i) => (
        // Só a primeira ocorrência de cada logo é lida por leitores de tela.
        <li key={`${c.slug}-${i}`} className="shrink-0 px-6 md:px-7" aria-hidden={i >= clientes.length ? true : undefined}>
          <Image
            src={c.logo}
            alt={c.nome}
            width={200}
            height={56}
            draggable={false}
            className="hero-logo h-6 w-auto md:h-7"
          />
        </li>
      ))}
    </ul>
  )
}
