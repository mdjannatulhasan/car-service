import { Box, Container, Flex, Grid, GridItem, Link, Text, VStack } from '@chakra-ui/react'
import Head from 'next/head'
import HeroTitle from './../../components/atoms/HeroTitle'
import { Form } from './../../sections/Common/Form'
import FrontendHeader from './../../sections/Common/FrontendHeader'
import herobg from './.././../images/hero.png'
import * as yup from 'yup'
import AllServicesSlider from './../../sections/Landing/AllServicesSlider'
import FinancialFixbil from './../../sections/Landing/FinancialFixbil'
import FrontendFooter from './../../sections/Common/FrontendFooter'
import Testimonial from './../../sections/Landing/Testimonial'
import FeaturedServices from './../../sections/Landing/FeaturedServices'
import { useRouter } from 'next/router'
import EUKontroll from '../../sections/verksteder/EUKontroll'
import VerkstederService from '../../sections/verksteder/VerkstederService'
import AboutUsV from '../../sections/verksteder/AboutUsV'
import TextPrimary from '../../components/atoms/TextPrimary'
import GetServices from '../../hooks/GetServices'
import GetWorkshops from '../../hooks/GetWorkshops'
import Kontakt from '../../sections/verksteder/Kontakt'
import { ClockIcon, LocationMarkerIcon } from '@heroicons/react/solid'
import { EmailIcon, PhoneIcon } from '@chakra-ui/icons'
import NewAboutUs from '../../sections/Landing/NewAboutUs'
import InfoSec from '../../sections/verksteder/InfoSec'

export default function Home() {
    const router = useRouter();
    const { workshopName } = router.query;

    const { workshopData, workshopLoading } = GetWorkshops();
    let thisWorkshop = workshopData?.data.filter(workshop => workshop.slug === workshopName);
    if (workshopLoading) {
        return 'loading....'
    }
    return (
        <>
            <Head>
                <link rel="shortcut icon" href='./../favicon.svg' />
                <title>Fixbil - {thisWorkshop[0]?.name}</title>
            </Head>
            <FrontendHeader />
            <Box as='section' bg={`linear-gradient(rgba(0,0,0,.4),rgba(0,0,0,.4)),url(${herobg.src})`} bgSize='cover' mt={12}>
                <Container maxW='container.2xl' py={{ base: 16, lg: 104 }}>
                    <VStack color='white' textAlign='center' spacing={12}>
                        <HeroTitle>
                            <>{thisWorkshop[0]?.name}</><br />
                            Velkommen til ditt lokale bilverksted i Arna
                        </HeroTitle>
                        <Flex alignItems={{ lg: 'center' }} direction={{ base: 'column', lg: 'row' }} maxW='850px'>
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
                    </VStack>
                </Container>
            </Box>
            <InfoSec workshop={thisWorkshop[0]} />
            <VerkstederService />
            <FeaturedServices />
            <EUKontroll />
            <FinancialFixbil />
            <NewAboutUs />
            <Testimonial />
            <AllServicesSlider path='../' />
            <Kontakt workshop={thisWorkshop[0]} />
            <FrontendFooter />
        </>
    )
}
