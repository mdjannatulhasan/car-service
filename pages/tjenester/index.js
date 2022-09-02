import { Box, Container, Grid, GridItem, Skeleton } from '@chakra-ui/react';
import Head from 'next/head';
import React from 'react';
import SectionTitle from '../../components/atoms/SectionTitle';
import SingleSlideAllService from '../../components/molecules/LandingPage/SingleSlideAllService';
import GetServices from '../../hooks/GetServices';
import FrontendFooter from '../../sections/Common/FrontendFooter';
import FrontendHeader from '../../sections/Common/FrontendHeader';

const index = () => {
    const { data, isLoading } = GetServices();
    return (
        <>
            <Head>
                <title>Fixbil - Tjenester</title>
            </Head>
            <FrontendHeader />
            <Box as='section' py={16}>
                <Container maxW='container.xl'>
                    <SectionTitle>Alle våre tjenester</SectionTitle>
                    <Grid templateColumns={{ lg: 'repeat(4,1fr)' }} gap={10} mt={9}>

                        {data?.data.map(service =>
                            <GridItem key={service?.id}>
                                <Skeleton isLoaded={isLoading === false ? true : false}>
                                    <SingleSlideAllService
                                        percent='10%'
                                        imageIcon={service?.imageIcon}
                                        sliderTitle={service?.name}
                                        buttonTitle='Les Mer'
                                        price='$15.99'
                                        url={`/tjenester/${service?.slug}`}
                                        path='../'
                                    /></Skeleton>
                            </GridItem>
                        )}
                    </Grid>
                </Container>
            </Box>
            <FrontendFooter />
        </>
    );
};

export default index;