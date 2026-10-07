import Image from 'next/image'
import { MDXRemote } from 'next-mdx-remote/rsc'
import type { ComponentProps } from 'react'

const components = {
  h2: (p: ComponentProps<'h2'>) => <h2 className="mb-4 mt-8 text-3xl" {...p} />,
  h3: (p: ComponentProps<'h3'>) => <h3 className="mb-3 mt-6 text-2xl" {...p} />,
  p: (p: ComponentProps<'p'>) => <p className="mb-5" {...p} />,
  ul: (p: ComponentProps<'ul'>) => <ul className="mb-5 list-disc pl-6" {...p} />,
  ol: (p: ComponentProps<'ol'>) => <ol className="mb-5 list-decimal pl-6" {...p} />,
  li: (p: ComponentProps<'li'>) => <li className="mb-2" {...p} />,
  blockquote: (p: ComponentProps<'blockquote'>) => (
    <blockquote className="my-6 border-l-strong border-navy-900 pl-4 font-heading text-lg text-heading" {...p} />
  ),
  img: ({ src, alt }: ComponentProps<'img'>) =>
    typeof src === 'string' ? (
      <Image src={src} alt={alt ?? ''} width={760} height={428} className="my-6 h-auto w-full rounded-media" />
    ) : null,
}

export function PostBody({ source }: { source: string }) {
  return <MDXRemote source={source} components={components} />
}
