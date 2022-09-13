import { Box, Container, Flex, Grid, GridItem, Link, Text, VStack } from '@chakra-ui/react'
import Head from 'next/head'
import HeroTitle from './../../components/atoms/HeroTitle'
import FrontendHeader from './../../sections/Common/FrontendHeader'
import herobg from './.././../images/hero.png'
import FrontendFooter from './../../sections/Common/FrontendFooter'
import { useRouter } from 'next/router'
import TextPrimary from '../../components/atoms/TextPrimary'
import GetWorkshops from '../../hooks/GetWorkshops'

import { Wrapper, Status } from "@googlemaps/react-wrapper";
import Map from '../../components/GoogleMap/MyMap'
import MyMap from '../../components/GoogleMap/MyMap'
import Script from 'next/script'

export default function Home() {
    const router = useRouter();
    const { workshopName } = router.query;
    const render = (status = Status) => {
        return <h1>{status}</h1>;
    };

    const { workshopData, workshopLoading } = GetWorkshops();
    let thisWorkshop = workshopData?.data.filter(workshop => workshop.slug === workshopName);
    if (workshopLoading) {
        return 'loading....'
    }

    return (
        <>
            <Head>
                <link rel="shortcut icon" href='./../favicon.svg' />
                <title>Fixbil - Verksteder</title>
            </Head>
            <FrontendHeader />
            <Box as='section' bg={`linear-gradient(rgba(0,0,0,.4),rgba(0,0,0,.4)),url(${herobg.src})`} bgSize='cover' mt={12}>
                <Container maxW='container.2xl' py={{ base: 16, lg: 104 }}>
                    <VStack color='white' textAlign='center' spacing={12}>
                        <HeroTitle>
                            <>Alle Verksteder</>
                        </HeroTitle>
                    </VStack>
                </Container>
            </Box>
            <Grid templateColumns={{ lg: 'repeat(2,1fr)' }}>
                {/* {workshopData?.data.map(workshop => )} */}
                <MyMap address='Fixbil Arna, Arnatvedtvegen 143, 5262 Arnatvedt'></MyMap>
            </Grid>
            <FrontendFooter />
        </>
    )
}
