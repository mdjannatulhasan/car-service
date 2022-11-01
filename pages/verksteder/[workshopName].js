import { Box, Container, Flex, Grid, GridItem, Link, Text, VStack } from '@chakra-ui/react'
import Head from 'next/head'
import HeroTitle from './../../components/atoms/HeroTitle'
import { Form } from './../../sections/Common/Form'
import FrontendHeader from './../../sections/Common/FrontendHeader'
import herobg from './.././../images/hero.png'
import * as yup from 'yup'
import FinancialFixbil from './../../sections/Landing/FinancialFixbil'
import FrontendFooter from './../../sections/Common/FrontendFooter'
import Testimonial from './../../sections/Landing/Testimonial'
import FeaturedServices from './../../sections/Landing/FeaturedServices'
import { useRouter } from 'next/router'
import EUKontroll from '../../sections/verksteder/EUKontroll'
import VerkstederService from '../../sections/verksteder/VerkstederService'
import useWorkshops, { getWorkshops } from '../../hooks/useWorkshops'
import Kontakt from '../../sections/verksteder/Kontakt'
import NewAboutUs from '../../sections/Landing/NewAboutUs'
import InfoSec from '../../sections/verksteder/InfoSec'
import HeroForm from '../../components/molecules/common/HeroForm'
import { getFeaturedServices } from '../../hooks/useFeaturedServices'
import { getServices } from '../../hooks/useServices'
import { getTestimonials } from '../../hooks/useTestimonials'
import SectionTitle from '../../components/atoms/SectionTitle'
import TextBlock from '../../components/atoms/TextBlock'
import HeroForm2 from '../../components/molecules/common/HeroForm2'
import HeroFormNew from '../../sections/Common/HeroFormNew'

export default function Home({ workshops, featuredServices, testimonials, services }) {
    const router = useRouter();
    const { workshopName } = router.query;

    let thisWorkshop = workshops?.filter(workshop => workshop.slug === workshopName);

    return (
        <>
            <Head>
                <link rel="shortcut icon" href='./../favicon.svg' />
                <title>{thisWorkshop[0]?.name} - Fixbil</title>
                <link rel="canonical" href={`https://fixbil.no/tjenester/${thisWorkshop[0].slug}/`} />
                <meta name="description" content={thisWorkshop[0].metaDesc}></meta>
                <meta property="og:locale" content="nb_NO" />
                <meta property="og:type" content="article" />
                <meta property="og:title" content={`${thisWorkshop[0]?.name} - Fixbil`} />
                <meta property="og:description" content={thisWorkshop[0].metaDesc} />
                <meta property="og:url" content={`https://fixbil.no/tjenester/${thisWorkshop[0].slug}/`} />
                <meta property="og:site_name" content="Fixbil" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={`${thisWorkshop[0]?.name} - Fixbil`} />
                <meta name="twitter:description" content={thisWorkshop[0].metaDesc}></meta>
            </Head>
            <FrontendHeader services={services} />
            <Box as='section' bg={`linear-gradient(rgba(0,0,0,.4),rgba(0,0,0,.4)),url(${herobg.src})`} bgSize='cover' mt={12} mb='100px'>
                <Container maxW='container.2xl' pt={{ base: 16, lg: 104 }}>
                    <VStack color='white' textAlign='center' spacing={12}>
                        <HeroTitle>
                            Velkommen til ditt lokale bilverksted i {thisWorkshop[0]?.secondTitle}
                        </HeroTitle>
                        <Flex alignItems={{ lg: 'center' }} justify='center' direction={{ base: 'column', lg: 'row' }} position='relative' bottom='-100px' marginTop='-80px !important' w='full'>
                            <Flex bg='white' px={6} pt={5} pb={8} justify='center' color='#000000' borderRadius={4} boxShadow='0px 4px 8px rgba(0, 0, 0, 0.08)' flexDirection='column' maxW='800px' width='100%'>
                                <SectionTitle mb={2}>Bestill Time</SectionTitle>
                                <TextBlock pt='0'>Alle garantier blir ivaretatt</TextBlock>
                                <HeroFormNew services={services} path='./../' />
                            </Flex>
                        </Flex>
                    </VStack>
                </Container>
            </Box>
            <InfoSec workshop={thisWorkshop[0]} />
            <VerkstederService name={thisWorkshop[0].name} title={thisWorkshop[0]?.secTitle} description={thisWorkshop[0]?.description} secondTitle={thisWorkshop[0]?.secondTitle} secondSecTitle={thisWorkshop[0]?.secondSecTitile} secDescription={thisWorkshop[0]?.secDescription} omoss={thisWorkshop[0]?.omoss} />
            <FeaturedServices featuredServices={featuredServices} />
            <FinancialFixbil pb={16} />
            <EUKontroll pb={8} order={3} />
            <NewAboutUs />
            <Testimonial testimonials={testimonials} />
            <Kontakt workshop={thisWorkshop[0]} pt={16} />
            <FrontendFooter services={services} workshops={workshops} />
        </>
    )
}
export async function getServerSideProps(context) {
    const services = await getServices();
    const featuredServices = await getFeaturedServices();
    const workshops = await getWorkshops();
    const testimonials = await getTestimonials();
    return {
        props: { services, workshops, testimonials, featuredServices },
    }
}