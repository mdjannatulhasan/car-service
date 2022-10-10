import { Box, Container, Flex, Grid, GridItem, Link, Text, VStack } from '@chakra-ui/react'
import Head from 'next/head'
import HeroTitle from './../../components/atoms/HeroTitle'
import FrontendHeader from './../../sections/Common/FrontendHeader'
import herobg from './.././../images/hero.png'
import FrontendFooter from './../../sections/Common/FrontendFooter'
import { useRouter } from 'next/router'
import TextPrimary from '../../components/atoms/TextPrimary'
import useWorkshops, { getWorkshops } from '../../hooks/useWorkshops'

import { Wrapper, Status } from "@googlemaps/react-wrapper";
import Map from '../../components/GoogleMap/MyMap'
import MyMap from '../../components/GoogleMap/MyMap'
import Script from 'next/script'
import SingleWorkshopListing from '../../sections/verksteder/SingleWorkshopListing'
import SectionTitle from '../../components/atoms/SectionTitle'
import PrimaryButton from '../../components/atoms/PrimaryButton'
import NewAboutUs from '../../sections/Landing/NewAboutUs'
import InfoSec from '../../sections/verksteder/InfoSec'
import FinancialFixbil from '../../sections/Landing/FinancialFixbil'
import { getServices } from '../../hooks/useServices'

export default function Home({ workshops, services }) {
    const router = useRouter();
    const { workshopName } = router.query;
    const render = (status = Status) => {
        return <h1>{status}</h1>;
    };

    let thisWorkshop = workshops?.filter(workshop => workshop.slug === workshopName);

    return (
        <>
            <Head>
                <link rel="shortcut icon" href='./../favicon.svg' />
                <title>Verksteder - Fixbil</title>
                <link rel="canonical" href={`https://fixbil.no/verksteder/`} />
                <meta name="description" content="Verksteder i bergen med kvalitetsarbeid til fornuftige priser, se alle verksteder på fixbil.no. Bestill online eller ring oss i dag."></meta>
                <meta property="og:locale" content="nb_NO" />
                <meta property="og:type" content="article" />
                <meta property="og:title" content={`Verksteder - Fixbil`} />
                <meta property="og:description" content="Verksteder i bergen med kvalitetsarbeid til fornuftige priser, se alle verksteder på fixbil.no. Bestill online eller ring oss i dag." />
                <meta property="og:url" content={`https://fixbil.no/verksteder/`} />
                <meta property="og:site_name" content="Fixbil" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={`Verksteder - Fixbil`} />
                <meta name="twitter:description" content="Verksteder i bergen med kvalitetsarbeid til fornuftige priser, se alle verksteder på fixbil.no. Bestill online eller ring oss i dag."></meta>
            </Head>
            <FrontendHeader services={services} />
            <Box as='section' bg={`linear-gradient(rgba(0,0,0,.4),rgba(0,0,0,.4)),url(${herobg.src})`} bgSize='cover' mt={12}>
                <Container maxW='container.2xl' py={{ base: 16, lg: 104 }}>
                    <VStack color='white' textAlign='center' spacing={12}>
                        <HeroTitle>
                            <>Alle Verksteder</>
                        </HeroTitle>
                    </VStack>
                </Container>
            </Box>
            <Container maxW='container.2xl' py={16}>
                <Grid templateColumns={{ lg: 'repeat(1,1fr)' }} gap={10}>
                    {workshops?.map(workshop => <SingleWorkshopListing key={workshop?.id} workshop={workshop} />)}
                </Grid>
            </Container>

            <FinancialFixbil pb={16} />
            <FrontendFooter services={services} workshops={workshops} />
        </>
    )
}
export async function getServerSideProps(context) {
    const services = await getServices();
    const workshops = await getWorkshops();
    return {
        props: { services, workshops },
    }
}