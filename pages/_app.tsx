import { useEffect } from 'react'
import type { AppProps } from 'next/app'
import { Archivo } from 'next/font/google'
import Script from 'next/script'
import '../styles/index.css'

/* Served from this site, with a fallback of the same width so text doesn't jump when it arrives. */
const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], display: 'swap' })

/*
 * Google Analytics 4. The header and footer use plain links, so every page is a full load and the
 * config call below records each page view on its own; no router listener is needed.
 */
const GA_ID = 'G-BPEYMLB96Y'

/*
 * The kit's scripts (nav sheet, hovers, the hero's entrance, the moment) run once React has
 * hydrated, so they never race it. The header and footer use plain links between pages, so each
 * page load runs them again.
 */
const KIT_JS = ['/kit/system.js', '/kit/motion/motion.js', '/kit/layout/layout.js']
const DIAGRAM_JS = '/kit/diagrams/mount.js'

export default function MyApp({ Component, pageProps }: AppProps) {
  useEffect(() => {
    // The diagram script is the largest one, and only the homepage draws a diagram
    const scripts = document.querySelector('[data-diagram]') ? [...KIT_JS, DIAGRAM_JS] : KIT_JS
    for (const src of scripts) {
      if (document.querySelector(`script[src="${src}"]`)) continue
      const s = document.createElement('script')
      s.type = 'module'
      s.src = src
      document.body.appendChild(s)
    }
  }, [])

  return (
    <>
      <style jsx global>{`
        :root {
          --font-archivo: ${archivo.style.fontFamily};
        }
      `}</style>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
      </Script>
      <Component {...pageProps} />
    </>
  )
}
