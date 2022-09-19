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
import GetWorkshops from '../../hooks/GetWorkshops'
import Kontakt from '../../sections/verksteder/Kontakt'
import NewAboutUs from '../../sections/Landing/NewAboutUs'
import InfoSec from '../../sections/verksteder/InfoSec'
import HeroForm from '../../components/molecules/common/HeroForm'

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
                            Velkommen til ditt lokale bilverksted i Arna
                        </HeroTitle>
                        <Flex alignItems={{ lg: 'center' }} direction={{ base: 'column', lg: 'row' }} maxW='850px'>
                            <Flex bg='white' px={4} py={3} alignItems='center' color='#000000' borderRadius={4}>
                                <HeroForm />
                            </Flex>
                        </Flex>
                    </VStack>
                </Container>
            </Box>
            <InfoSec workshop={thisWorkshop[0]} />
            <VerkstederService title={thisWorkshop[0]?.secTitle} description={thisWorkshop[0]?.description} secondTitle={thisWorkshop[0]?.secondSecTitile} secondDesc={thisWorkshop[0]?.secDescription} />
            <FeaturedServices />
            <EUKontroll />
            <FinancialFixbil />
            <NewAboutUs />
            <Testimonial />
            <Kontakt workshop={thisWorkshop[0]} pt={16} />
            <FrontendFooter />
        </>
    )
}
