import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
    return (
        <Html lang='no'>
            <Head>
                <meta charset="UTF-8" />
                <meta name="viewport" content="width=device-width"></meta>
                <meta name="robots" content="follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"></meta>
                <link rel="shortcut icon" href='favicon.svg' />
                <meta property="og:locale" content="nb_NO"></meta>
                <link href="https://fonts.googleapis.com/css2?family=Lexend:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
            </Head>
            <body>
                <Main />
                <NextScript />
            </body>
        </Html>
    )
}