import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

export const alt = 'Roots Marketing Digital: Antes dos frutos, existem as raízes.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

/** O arquivo do logo é quadrado (1080px) com margem; esta é a área do lockup dentro dele. */
const LOGO = { x: 101, y: 435, largura: 877, altura: 233, escala: 0.4 }

/** Imagem de compartilhamento de todas as páginas sem imagem própria. O next/og não lê CSS nem woff2. */
export default async function OpengraphImage() {
  const [fonte, logo] = await Promise.all([
    readFile(join(process.cwd(), 'app/_fontes/LibreBaskerville-Regular.ttf')),
    readFile(join(process.cwd(), 'public/brand/png/lime-no-bg.png'), 'base64'),
  ])
  const { x, y, largura, altura, escala } = LOGO

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '80px 88px',
          background: '#121830',
          color: '#FFFFFF',
          fontFamily: 'Libre Baskerville',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 92, lineHeight: 1.2, letterSpacing: '-0.02em' }}>
          <span>Antes dos frutos,</span>
          <span>existem as raízes.</span>
        </div>
        <div style={{ display: 'flex', position: 'relative', overflow: 'hidden', width: largura * escala, height: altura * escala }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`data:image/png;base64,${logo}`}
            alt=""
            width={1080 * escala}
            height={1080 * escala}
            style={{ position: 'absolute', left: -x * escala, top: -y * escala }}
          />
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: 'Libre Baskerville', data: fonte, weight: 400, style: 'normal' }] },
  )
}
