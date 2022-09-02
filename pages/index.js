import { Box, Container, Flex } from '@chakra-ui/react'
import Head from 'next/head'
import HeroTitle from '../components/atoms/HeroTitle'
import PrimaryButton from '../components/atoms/PrimaryButton'
import TextBlock from '../components/atoms/TextBlock'
import TextPrimary from '../components/atoms/TextPrimary'
import { Form } from '../sections/Common/Form'
import FrontendHeader from '../sections/Common/FrontendHeader'
import herobg from './../images/hero.png'
import * as yup from 'yup'

export default function Home() {
    return (
        <>
            <Head>
                <title>Fixbil</title>
            </Head>
            <Container maxW='container.2xl' py={104} px='50px' bg={`linear-gradient(rgba(0,0,0,.4),rgba(0,0,0,.4)),url(${herobg.src})`} bgSize='cover'>
                <Box color='white'>
                    <HeroTitle>
                        <TextPrimary>Foretrukket verksted</TextPrimary><br />
                        i Bergen, Sotra, Askøy & Alver
                    </HeroTitle>
                    <Box maxW='450px' fontWeight={500}>
                        <TextBlock color='white'>
                            Våre bilverksteder i Bergen og omegn utfører reperasjoner og service på alle bilmerker. Om du fremdeles har nybilgaranti på bilen din, så blir den ivaretatt hos oss.
                        </TextBlock>
                    </Box>
                    <Flex>
                        <Box>
                            <PrimaryButton>Bestill Time</PrimaryButton>
                        </Box>
                        <Form
                            columns={4}
                            fields={{
                                fullName: {
                                    colSpan: 1,
                                    label: "Full Name",
                                    type: "text",
                                    validate: yup.string().required(),
                                },
                                email: {
                                    colSpan: 1,
                                    label: "Email",
                                    type: "email",
                                    validate: yup.string().email().required(),
                                },
                            }}
                            button={{
                                colSpan: 1,
                                text: "Send",
                                loadingText: "Sending...",
                            }}
                        />
                    </Flex>
                </Box>
            </Container>
        </>
    )
}
