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
import Getservices from '../../hooks/Getservices'
import Kontakt from '../../sections/verksteder/Kontakt'
import { ClockIcon, LocationMarkerIcon } from '@heroicons/react/solid'
import { EmailIcon, PhoneIcon } from '@chakra-ui/icons'
import NewAboutUs from '../../sections/Landing/NewAboutUs'
import InfoSec from '../../sections/verksteder/InfoSec'
import SectionTitle from '../../components/atoms/SectionTitle'
import SectionText300 from '../../components/atoms/SectionText300'
import PrimaryButton from '../../components/atoms/PrimaryButton'
import ImagwWithOrangeShape from '../../components/molecules/LandingPage/ImagwWithOrangeShape'
import mail from '../../images/mail.jpeg'
import AllServices from '../../sections/tjenester/AllServices'

export default function Home() {
    const router = useRouter();
    const { serviceName } = router.query;

    const { servicesData, isLoading } = GetServices();
    let thisService = servicesData?.data.filter(service => service.slug === serviceName);
    if (isLoading) {
        return 'loading....'
    }
    return (
        <>
            <Head>
                <link rel="shortcut icon" href='./../favicon.svg' />
                <title>Fixbil - {thisService[0]?.name}</title>
            </Head>
            <FrontendHeader />
            <Box as='section' bg={`linear-gradient(rgba(0,0,0,.4),rgba(0,0,0,.4)),url(${herobg.src})`} bgSize='cover' mt={12}>
                <Container maxW='container.2xl' py={{ base: 16, lg: 104 }}>
                    <VStack color='white' textAlign='center' spacing={12}>
                        <HeroTitle>
                            <Box as='span' color='brand.400'>{thisService[0]?.name}</Box><br />
                            <Box display='inline-block' mt={4}>Velkommen til ditt lokale bilverksted i Arna</Box><br />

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
            <Box as='section' pt={16} pb={0}>
                <Container maxW='container.2xl' bg='#f7f7f7' py={12} borderRadius={8} px={8}>
                    <Grid templateColumns={{ lg: 'repeat(5,1fr)' }} gap={10} alignItems='center'>

                        <GridItem colSpan={{ lg: 2 }} height='100%' pb={6}>
                            <ImagwWithOrangeShape imageSec={mail} />
                        </GridItem>
                        <GridItem colSpan={{ lg: 3 }}>
                            <SectionTitle color='#4B4B4B'>
                                EU-Kontroll
                            </SectionTitle>
                            <SectionText300>
                                Ved EU-kontroll gir våre sertifiserte mekanikere en nøyaktig vurdering av bilens tilstand. Du kan alltid stole på at vi får jobben gjort til oppsatt tidspunkt og vi kan også gi et uforpliktende tilbud på utbedring av eventuelle feil eller mangler. <br />
                                Ta kontakt med en av våre hyggelige medarbeidere og bestill time i dag!
                            </SectionText300>
                            <Box mt={5}>
                                <PrimaryButton url='/bestill-time'>Bestill Time</PrimaryButton>
                            </Box>
                        </GridItem>
                    </Grid>
                </Container>
            </Box>
            <AllServices path={'../'} imgWithBg={true} title='Alle vare tjenester' />
            <FrontendFooter />
        </>
    )
}
