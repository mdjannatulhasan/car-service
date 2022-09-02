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
            900: '#82310c',
            800: '#a1390b',
            700: '#cc4902',
            600: '#ff6600',
            500: '#ff7f0a',
            400: '#ff9d32',
            300: '#ffc26d',
            200: '#FDF1E9',
            100: '#fff0d3',
            50: '#fff8ec',
            'btn': '#f59460'
        },
        linkText: {
            500: '#1c3fb7',
            400: '#5475e5'
        },
        sectionText: {
            500: '#586a8d',
            600: '#909ebb',
            700: '#324770',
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
            heading: `'DM Sans', sans-serif`,
            body: `'DM Sans', sans-serif`,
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
