import Image from 'next/image'
import { getClientes } from '@/lib/content'

/** Faixa de logos em scroll infinito, todos na mesma cor discreta (tons de cinza). Pausa no hover. */
export async function BrandStrip() {
  const clientes = await getClientes()
  if (clientes.length === 0) return null
  return (
    <section aria-label="Marcas atendidas pela Roots" className="group overflow-hidden border-b border-border-subtle bg-surface-page py-3">
      <ul className="m-0 flex w-max list-none items-center gap-x-16 p-0 animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {[...clientes, ...clientes].map((c, i) => (
          <li key={`${c.slug}-${i}`} className="shrink-0" aria-hidden={i >= clientes.length}>
            <Image
              src={c.logo}
              alt={c.nome}
              width={200}
              height={56}
              className="h-btn-md w-auto opacity-60 grayscale"
            />
          </li>
        ))}
      </ul>
    </section>
  )
}
