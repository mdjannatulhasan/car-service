import { ChakraProvider, extendTheme } from '@chakra-ui/react'
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query'
import '../styles/globals.css'
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import Head from 'next/head';
function MyApp({ Component, pageProps }) {

    const colors = {
        brand: {
            900: '#7e1b10',
            800: '#9d1e0f',
            700: '#c62208',
            600: '#ef3407',
            500: '#fe4e11',
            400: '#FF773D',
            300: '#ffa571',
            200: '#ffcaa8',
            100: '#ffe6d4',
            50: '#fff4ed',
            'btn': '#FF9554',
            'btn2': '#2B3FFF',
            'checkIcon': '#58F266'
        },
        linkText: {
            500: '#1c3fb7',
            400: '#5475e5'
        },
        sectionText: {
            500: '#586a8d',
            600: '#909ebb',
            700: '#324770',
        },
        btn: {
            secondary: '#262125'
        }
    }

    const theme = extendTheme({
        colors,
        sizes: {
            container: {
                xl: '1168px',
                '2xl': '1216px',
            }
        },
        fonts: {
            heading: `'Lexend', sans-serif`,
            body: `'Lexend', sans-serif`,
        },
    })
    const queryClient = new QueryClient()
    return (
        <QueryClientProvider client={queryClient}>
            <Head>
                <title>Fixbil</title>
            </Head>
            <ChakraProvider theme={theme}>
                <Component {...pageProps} />
            </ChakraProvider>
        </QueryClientProvider>
    )
}

export default MyApp
