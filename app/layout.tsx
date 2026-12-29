import type { Metadata, Viewport } from 'next'
import { Libre_Baskerville, Montserrat } from 'next/font/google'
import Script from 'next/script'
import { ConsentBanner } from '@/components/layout/ConsentBanner'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { WhatsAppFab } from '@/components/layout/WhatsAppFab'
import { JsonLd } from '@/components/seo/JsonLd'
import { config, siteUrl } from '@/lib/config'
import { professionalServiceJsonLd } from '@/lib/seo'
import './globals.css'

const baskerville = Libre_Baskerville({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
  variable: '--font-baskerville',
})

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '600'],
  display: 'swap',
  variable: '--font-montserrat',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: config.nomeFantasia, template: `%s | ${config.nomeFantasia}` },
  applicationName: config.nomeFantasia,
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover', // habilita env(safe-area-inset-*) no iOS
}

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${baskerville.variable} ${montserrat.variable}`}>
      <body>
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-pill focus:bg-navy-900 focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white focus:hover:text-white"
        >
          Pular para o conteúdo
        </a>
        <Header />
        <main id="conteudo" tabIndex={-1} className="scroll-mt-header outline-none">
          {children}
        </main>
        <Footer />
        <WhatsAppFab />
        <ConsentBanner />
        <JsonLd data={professionalServiceJsonLd()} />

        {GTM_ID && (
          <>
            <Script id="gtm" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=document.getElementsByTagName('script')[0],j=document.createElement('script');j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id=${GTM_ID}';f.parentNode.insertBefore(j,f);`}
            </Script>
            <noscript>
              <iframe
                src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
                height="0"
                width="0"
                style={{ display: 'none', visibility: 'hidden' }}
                title="Google Tag Manager"
              />
            </noscript>
          </>
        )}
      </body>
    </html>
  )
}
