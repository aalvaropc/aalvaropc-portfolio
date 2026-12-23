import Head from 'next/head'
import SiteNavbar from '../site-navbar'
import SiteFooter from '../site-footer'

export default function Shell({ children, router }) {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-background">
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Alvaro Peña — Software Engineer</title>
        <meta
          name="description"
          content="Software Engineer. Construyo sistemas backend confiables, gateways de modelos y agentes de IA verificables."
        />
      </Head>

      <SiteNavbar path={router?.asPath} />

      <main className="mx-auto max-w-4xl px-5 pb-16 pt-20 sm:px-6 print:max-w-none print:p-0">
        {children}
        <SiteFooter />
      </main>
    </div>
  )
}
