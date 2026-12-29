import type { Metadata } from 'next'
import Link from 'next/link'
import { Icon } from '@/components/ui/Icon'
import { Section } from '@/components/ui/Section'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'
import { navLinks } from '@/lib/nav'

// O noindex vem do próprio Next em toda resposta 404.
export const metadata: Metadata = { title: 'Página não encontrada' }

const caminhos = navLinks

/** 404 de rotas e de artigos inexistentes: diz o que houve e mostra por onde seguir. */
export default function NotFound() {
  return (
    <Section labelledBy="nao-encontrada-h1">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-6">
        <div className="min-w-0 lg:col-span-7">
          <h1 id="nao-encontrada-h1" className="text-balance text-4xl tracking-tightest md:text-5xl">
            Esta página não existe.
          </h1>
          <p className="mt-5 max-w-[34rem] text-lg">
            O link pode estar errado ou a página pode ter mudado de endereço. Escolha por onde continuar.
          </p>
          <div className="mt-7">
            <WhatsAppButton origem="404" variant="inverse" size="lg">
              Conversar no WhatsApp
            </WhatsAppButton>
          </div>
        </div>
        <nav aria-label="Por onde continuar" className="min-w-0 lg:col-span-4 lg:col-start-9">
          <ul className="m-0 list-none border-t border-border-subtle p-0">
            {caminhos.map((l) => (
              <li key={l.href} className="border-b border-border-subtle">
                <Link
                  href={l.href}
                  className="group flex min-h-[48px] items-center justify-between gap-4 py-4 font-heading text-xl text-heading no-underline"
                >
                  {l.label}
                  <span className="transition-transform duration-base ease-standard group-hover:translate-x-1">
                    <Icon name="arrow-right" size="sm" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </Section>
  )
}
