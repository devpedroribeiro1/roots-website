import Image from 'next/image'
import { PortableText, type PortableTextBlock, type PortableTextComponents } from 'next-sanity'
import { urlFor } from '@/lib/sanity/image'

const components: PortableTextComponents = {
  block: {
    h2: ({ children }) => <h2 className="mb-4 mt-8 text-3xl">{children}</h2>,
    h3: ({ children }) => <h3 className="mb-3 mt-6 text-2xl">{children}</h3>,
    normal: ({ children }) => <p className="mb-5">{children}</p>,
    blockquote: ({ children }) => (
      <blockquote className="my-6 border-l-strong border-navy-900 pl-4 font-heading text-lg text-heading">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className="mb-5 list-disc pl-6">{children}</ul>,
    number: ({ children }) => <ol className="mb-5 list-decimal pl-6">{children}</ol>,
  },
  listItem: { bullet: ({ children }) => <li className="mb-2">{children}</li>, number: ({ children }) => <li className="mb-2">{children}</li> },
  types: {
    image: ({ value }) => (
      <Image
        src={urlFor(value).width(1520).url()}
        alt={value.alt ?? ''}
        width={760}
        height={428}
        className="my-6 h-auto w-full rounded-media"
      />
    ),
  },
}

export function PostBody({ value }: { value: PortableTextBlock[] }) {
  return <PortableText value={value} components={components} />
}
