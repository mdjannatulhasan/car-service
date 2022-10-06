import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
    return (
        <Html>
            <Head>
                <link rel="shortcut icon" href='favicon.svg' />
                <link href="https://fonts.googleapis.com/css2?family=Lexend:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
                <meta name="description" content="Fixbil, Foretrukket Bilverksted i Bergen, Sotra, Askøy &amp; Alver beholder du ny bilgaranti. Vi har også svært konkurransedyktige priser på alle tjenester."></meta>
            </Head>
            <body>
                <Main />
                <NextScript />
            </body>
        </Html>
    )
}