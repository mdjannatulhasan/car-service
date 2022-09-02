import { Container } from '@chakra-ui/react'
import Head from 'next/head'
import FrontendHeader from '../sections/Common/FrontendHeader'
import herobg from './../images/hero.png'

export default function Home() {
    return (
        <>
            <Head>
                <title>Fixbil</title>
            </Head>
            <Container maxW='container.2xl' py={20} bg={`linear-gradient(rgba(0,0,0,.4),rgba(0,0,0,.4)),url(${herobg.src})`} bgSize='cover'>

            </Container>
        </>
    )
}
