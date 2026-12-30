import { defineQuery } from 'next-sanity'

export const CLIENTES_QUERY = defineQuery(`*[_type == "cliente"] | order(destaque desc, ordem asc){
  "slug": slug.current, nome, logo, segmento, cidade, execucao, resultado, periodo, destaque, ordem
}`)

export const DEPOIMENTOS_QUERY = defineQuery(`*[_type == "depoimento" && defined(texto)] | order(destaque desc, ordem asc){
  "id": _id, autor, texto, "nota": coalesce(nota, 5), origem, destaque,
  "cliente": cliente->{ "slug": slug.current, nome, logo, resultado, periodo }
}`)

export const SITES_QUERY = defineQuery(`*[_type == "site" && defined(url)] | order(ordem asc){
  nome, url, imagem, "imagemAlt": imagem.alt, tipo, descricao, "cliente": cliente->{ nome, segmento }
}`)

export const FAQ_QUERY = defineQuery(`*[_type == "faq" && defined(resposta)] | order(ordem asc){ pergunta, resposta }`)

const POST_FIELDS = `"slug": slug.current, titulo, resumo, capa, data, autor, conteudo`

export const POSTS_QUERY = defineQuery(
  `*[_type == "post" && defined(slug.current)] | order(data desc){ ${POST_FIELDS} }`,
)

export const POST_QUERY = defineQuery(
  `*[_type == "post" && slug.current == $slug][0]{ ${POST_FIELDS} }`,
)
