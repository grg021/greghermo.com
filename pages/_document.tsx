import Document, { Html, Head, Main, NextScript } from 'next/document'

/*
 * tasteskill deal (plan line 2), see DESIGN.md:
 * type service · hero split · palette brand (court blue, navy ink, ball yellow on the blue band) · type archivo · radius sharp
 * nav-centre · footer-columns · close-type · rhythm dark-band · buttons block · mark ring
 * moment word-highlight (the Journey statement)
 *
 * The kit's stylesheets and the palette are in styles/index.css.
 */

/* The hero's entrance and the moment guard, set before the first paint (motion.md, moments.md). */
const GUARDS = `document.documentElement.classList.add('m-enter');setTimeout(function(){document.documentElement.classList.add('m-enter-done')},700);
document.documentElement.classList.add('mo-js');setTimeout(function(){document.documentElement.classList.add('mo-safe')},2500);`

export default class MyDocument extends Document {
  render() {
    return (
      <Html lang="en" data-type="service" data-radius="sharp" data-buttons="block" data-motion="">
        <Head>
          <meta name="site-kind" content="other" />
          <meta name="page-type" content="service" />
          <script dangerouslySetInnerHTML={{ __html: GUARDS }} />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    )
  }
}
