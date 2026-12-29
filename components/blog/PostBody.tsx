import Image from 'next/image'
import { PortableText, type PortableTextBlock, type PortableTextBlockComponent, type PortableTextComponents } from 'next-sanity'
import { siteUrl } from '@/lib/config'
import { urlFor } from '@/lib/sanity/image'
import { dimensoesDaImagem, type TituloArtigo } from './texto'

const externo = (href: string) => /^https?:\/\//.test(href) && !href.startsWith(siteUrl)

/** O h1 da página é o título do artigo; um h1 dentro do corpo vira h2. Estilos em blog.css (.blog-corpo). */
function componentes(titulos: TituloArtigo[]): PortableTextComponents {
  const ids = new Map(titulos.map((t) => [t.chave, t.id]))
  const h2: PortableTextBlockComponent = ({ children, value }) => (
    <h2 id={value._key ? ids.get(value._key) : undefined}>{children}</h2>
  )
  return {
    block: { h1: h2, h2 },
    marks: {
      link: ({ children, value }) => {
        const href: string = value?.href ?? ''
        if (!href) return <>{children}</>
        return externo(href) ? (
          <a href={href} target="_blank" rel="noopener noreferrer">
            {children}
          </a>
        ) : (
          <a href={href}>{children}</a>
        )
      },
    },
    types: {
      image: ({ value }) => {
        if (!value?.asset) return null
        const { largura, altura } = dimensoesDaImagem(value)
        return (
          <figure>
            <Image
              src={urlFor(value).width(1344).fit('max').url()}
              alt={value.alt ?? ''}
              width={largura}
              height={altura}
              sizes="(min-width: 720px) 672px, 100vw"
            />
            {value.legenda && <figcaption>{value.legenda}</figcaption>}
          </figure>
        )
      },
    },
  }
}

export function PostBody({ value, titulos }: { value: PortableTextBlock[]; titulos: TituloArtigo[] }) {
  return (
    <div className="blog-corpo">
      <PortableText value={value} components={componentes(titulos)} />
    </div>
  )
}
