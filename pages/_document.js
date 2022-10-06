import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
    return (
        <Html lang='no'>
            <Head>
                <link rel="shortcut icon" href='favicon.svg' />
                <link href="https://fonts.googleapis.com/css2?family=Lexend:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
                <meta name="description" content="Fixbil, Foretrukket Bilverksted i Bergen, Sotra, Askøy &amp; Alver beholder du ny bilgaranti. Vi har også svært konkurransedyktige priser på alle tjenester."></meta>
                <meta name="robots" content="follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"></meta>
                <meta property="og:type" content="website" />
                <meta property="og:title" content="Fixbil - Foretrukket Bilverksted i Bergen, Sotra, Askøy" />
                <meta property="og:site_name" content="Fixbil"></meta>
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Fixbil - Foretrukket Bilverksted i Bergen, Sotra, Askøy" />
                <meta name="twitter:description" content="Fixbil, Foretrukket Bilverksted i Bergen, Sotra, Askøy &amp; Alver beholder du ny bilgaranti. Vi har også svært konkurransedyktige priser på alle tjenester." />
            </Head>
            <body>
                <Main />
                <NextScript />
            </body>
        </Html>
    )
}