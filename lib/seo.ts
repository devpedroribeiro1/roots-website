import type { Metadata } from 'next'
import { config, isPending, siteUrl } from './config'
import type { FAQ, Post } from './types'

const LOGO = '/brand/webp/logo-lime-on-navy.webp'

/** Imagem de compartilhamento padrão, gerada em app/opengraph-image.tsx. */
const OG_PADRAO = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  alt: 'Roots Marketing Digital: Antes dos frutos, existem as raízes.',
}

type MetaInput = {
  title: string
  description: string
  path: string // ex.: "/servicos"
  image?: string
  type?: 'website' | 'article'
  publishedTime?: string
  absoluteTitle?: boolean
}

export function buildMetadata({
  title,
  description,
  path,
  image,
  type = 'website',
  publishedTime,
  absoluteTitle,
}: MetaInput): Metadata {
  const url = `${siteUrl}${path}`
  const img = image ? { url: image, alt: title } : OG_PADRAO
  const fullTitle = absoluteTitle ? title : `${title} | ${config.nomeFantasia}`
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: config.nomeFantasia,
      locale: 'pt_BR',
      type,
      images: [img],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: [{ url: img.url, alt: img.alt }] },
  }
}

const definido = (v: string | null | undefined): v is string => !isPending(v)

export function professionalServiceJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${siteUrl}/#organization`,
    name: config.nomeFantasia,
    url: siteUrl,
    logo: `${siteUrl}/brand/webp/logo-navy-on-white.webp`,
    image: `${siteUrl}${LOGO}`,
    telephone: `+${config.whatsapp.numero}`,
    email: config.email,
    areaServed: { '@type': 'Country', name: 'Brasil' },
    sameAs: [config.instagramUrl],
  }
}

export function faqJsonLd(items: FAQ[]): Record<string, unknown> | null {
  const respondidas = items.filter((i) => definido(i.resposta))
  if (!respondidas.length) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: respondidas.map((i) => ({
      '@type': 'Question',
      name: i.pergunta,
      acceptedAnswer: { '@type': 'Answer', text: i.resposta },
    })),
  }
}

export function articleJsonLd(post: Post): Record<string, unknown> {
  const url = `${siteUrl}/blog/${post.slug}`
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.titulo,
    description: post.resumo,
    image: post.capa.startsWith('http') ? post.capa : `${siteUrl}${post.capa}`,
    datePublished: post.data,
    author: { '@type': 'Person', name: post.autor },
    publisher: { '@id': `${siteUrl}/#organization` },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
  }
}

export function breadcrumbJsonLd(items: Array<{ nome: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.nome,
      item: `${siteUrl}${it.path}`,
    })),
  }
}
