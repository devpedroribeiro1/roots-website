import { Section } from '@/components/ui/Section'
import { getBlogTextos, getPosts } from '@/lib/content'
import { PostLinha } from './PostLinha'

const LIMITE = 3

/** Outros artigos recentes. Sem outros, a seção não existe. */
export async function LeiaTambem({ slugAtual }: { slugAtual: string }) {
  const outros = (await getPosts()).filter((p) => p.slug !== slugAtual).slice(0, LIMITE)
  if (outros.length === 0) return null
  return (
    <Section divider labelledBy="leia-tambem-h2">
      <h2 id="leia-tambem-h2" className="text-3xl">
        {getBlogTextos().relacionadosTitulo}
      </h2>
      <ul className="m-0 mt-6 list-none border-b border-border-subtle p-0">
        {outros.map((p) => (
          <PostLinha key={p.slug} post={p} nivel="h3" />
        ))}
      </ul>
    </Section>
  )
}
