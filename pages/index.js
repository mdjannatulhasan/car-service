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
import AllServicesSlider from '../sections/Landing/AllServicesSlider'
import FinancialFixbil from '../sections/Landing/FinancialFixbil'
import OrderService from '../sections/Landing/OrderService'
import FrontendFooter from '../sections/Common/FrontendFooter'
import AboutUs from '../sections/Landing/AboutUs'
import Testimonial from '../sections/Landing/Testimonial'
import BrandService from '../sections/Landing/BrandService'
import SubscriptionLetter from '../sections/Landing/SubscriptionLetter'
import FAQSection from '../sections/Landing/FAQSection'
import FloatingButton from '../components/atoms/FloatingButton'
import FeaturedServices from '../sections/Landing/FeaturedServices'
import NewAboutUs from '../sections/Landing/NewAboutUs'

export default function Home() {
    return (
        <>
            <Head>
                <title>Fixbil</title>
            </Head>
            <FrontendHeader />
            <Box as='section' bg={`linear-gradient(rgba(0,0,0,.4),rgba(0,0,0,.4)),url(${herobg.src})`} bgSize='cover' mt={12}>
                <Container maxW='container.2xl' py={{ base: 16, lg: 104 }}>
                    <Box color='white' textAlign='center'>
                        <HeroTitle>
                            <TextPrimary>Foretrukket verksted</TextPrimary><br />
                            i Bergen, Sotra, Askøy & Alver
                        </HeroTitle>
                        <Box maxW='450px' fontWeight={500} mx='auto'>
                            <TextBlock color='white'>
                                Våre bilverksteder i Bergen og omegn utfører reperasjoner og service på alle bilmerker. Om du fremdeles har nybilgaranti på bilen din, så blir den ivaretatt hos oss.
                            </TextBlock>
                        </Box>
                        <Flex minW='200px' mb={{ base: 5, lg: 10 }} justify='center' flexWrap='wrap' gap={6}>
                            <PrimaryButton>Bestill Time</PrimaryButton>
                            <PrimaryButton>Ring oss</PrimaryButton>
                        </Flex>
                        <Flex alignItems={{ lg: 'center' }} direction={{ base: 'column', lg: 'row' }}>

                            <Flex bg='white' px={4} py={3} alignItems='center' color='#000000' borderRadius={4}>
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
                    </Box>
                </Container>
            </Box>
            <FeaturedServices />
            <FinancialFixbil />
            <BrandService />
            <NewAboutUs />
            <Testimonial />
            <AllServicesSlider />
            <SubscriptionLetter />
            <FAQSection></FAQSection>

            <FrontendFooter />
        </>
    )
}
