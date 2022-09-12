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
import { useEffect, useRef, useState } from 'react'

export default function Home() {
    const ref = useRef(null);
    const [map, setMap] = useState();

    useEffect(() => {
        if (ref.current && !map) {
            setMap(new window.google.maps.Map(ref.current, {}));
        }
    }, [ref, map]);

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
                            <TextPrimary>Alle Verksteder</TextPrimary>
                        </HeroTitle>
                    </VStack>
                </Container>
            </Box>
            <Wrapper apiKey={"AIzaSyD02t_VDReDcQESF7uPlqgE77nXfLWS7iU"} render={render}>

            </Wrapper>
            <FrontendFooter />
        </>
    )
}
