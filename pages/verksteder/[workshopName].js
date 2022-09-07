import { Box, Container, Flex, VStack } from '@chakra-ui/react'
import Head from 'next/head'
import HeroTitle from './../../components/atoms/HeroTitle'
import PrimaryButton from './../../components/atoms/PrimaryButton'
import TextBlock from './../../components/atoms/TextBlock'
import TextPrimary from './../../components/atoms/TextPrimary'
import { Form } from './../../sections/Common/Form'
import FrontendHeader from './../../sections/Common/FrontendHeader'
import herobg from './.././../images/hero.png'
import * as yup from 'yup'
import AllServicesSlider from './../../sections/Landing/AllServicesSlider'
import FinancialFixbil from './../../sections/Landing/FinancialFixbil'
import FrontendFooter from './../../sections/Common/FrontendFooter'
import AboutUs from './../../sections/Landing/AboutUs'
import Testimonial from './../../sections/Landing/Testimonial'
import BrandService from './../../sections/Landing/BrandService'
import SubscriptionLetter from './../../sections/Landing/SubscriptionLetter'
import FAQSection from './../../sections/Landing/FAQSection'
import FeaturedServices from './../../sections/Landing/FeaturedServices'
import { useRouter } from 'next/router'
import EUKontroll from '../../sections/verksteder/EUKontroll'
import VerkstederService from '../../sections/verksteder/VerkstederService'

export default function Home() {
    const router = useRouter();
    const { workshopName } = router.query;
    return (
        <>
            <Head>
                <link rel="shortcut icon" href='./../favicon.svg' />
                <title>Fixbil - {workshopName}</title>
            </Head>
            <FrontendHeader />
            <Box as='section' bg={`linear-gradient(rgba(0,0,0,.4),rgba(0,0,0,.4)),url(${herobg.src})`} bgSize='cover' mt={12}>
                <Container maxW='container.2xl' py={{ base: 16, lg: 104 }}>
                    <VStack color='white' textAlign='center' spacing={12}>
                        <HeroTitle>
                            <TextPrimary>Fixbil Arna</TextPrimary><br />
                            Velkommen til ditt lokale bilverksted i Arna
                        </HeroTitle>
                        <Flex alignItems={{ lg: 'center' }} direction={{ base: 'column', lg: 'row' }} maxW='850px'>
                            <Flex bg='white' px={4} py={3} alignItems='center' color='#000000'>
                                <Form
                                    columns={5}
                                    columnsSm={2}
                                    fields={{
                                        date: {
                                            colSpan: 1,
                                            placeholder: "Valg dato",
                                            type: "text",
                                            validate: yup.string().required('*obligatorisk'),
                                        },
                                        skiltNummer: {
                                            colSpan: 1,
                                            placeholder: "Skilt Nummer",
                                            type: "text",
                                            validate: yup.string().required('*obligatorisk'),
                                        },
                                        telefon: {
                                            colSpan: 1,
                                            placeholder: "Telefon",
                                            type: "tel",
                                            validate: yup.string().required('*obligatorisk'),
                                        },
                                        mail: {
                                            colSpan: 1,
                                            placeholder: "Mail",
                                            type: "email",
                                            validate: yup.string().email('Vennligst legg til en gyldig e-post').required('*obligatorisk'),
                                        },
                                    }}
                                    button={{
                                        colSpanLg: 1,
                                        colSpanMd: 2,
                                        colSpanSm: 2,
                                        colSpanBase: 1,
                                        text: "Send",
                                        loadingText: "Sending...",
                                    }}
                                />
                            </Flex>
                        </Flex>
                    </VStack>
                </Container>
            </Box>
            <FeaturedServices />
            <EUKontroll />
            <FinancialFixbil />
            <VerkstederService />
            <AboutUs />
            <Testimonial />
            <AllServicesSlider path='../' />
            <FrontendFooter />
        </>
    )
}
