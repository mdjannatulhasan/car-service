import { Box, Container, Grid, GridItem, Skeleton, VStack } from '@chakra-ui/react';
import Head from 'next/head';
import React from 'react';
import HeroTitle from '../../components/atoms/HeroTitle';
import PrimaryButton from '../../components/atoms/PrimaryButton';
import SectionTitle from '../../components/atoms/SectionTitle';
import TextPrimary from '../../components/atoms/TextPrimary';
import SingleSlideAllService from '../../components/molecules/LandingPage/SingleSlideAllService';
import SingleServiceListing from '../../components/molecules/ServicePage/SingleServiceListing';
import GetServices from '../../hooks/GetServices';
import FrontendFooter from '../../sections/Common/FrontendFooter';
import FrontendHeader from '../../sections/Common/FrontendHeader';
import FAQSection from '../../sections/Landing/FAQSection';
import NewAboutUs from '../../sections/Landing/NewAboutUs';
import InfoSec from '../../sections/verksteder/InfoSec';
import herobg from './.././../images/hero.png'

const thisWorkshop = {
    location: 'Tucson, Arizona 80210 501 Archwood Lane',
    mail: 'fana@fixbil.no',
    mobile: '2345434563',
    openingHours: 'Monday to Saturday (8 am - 12 pm)',
}
const index = () => {
    const { servicesData, isLoading } = GetServices();
    return (
        <>
            <Head>
                <title>Fixbil - Tjenester</title>
            </Head>
            <FrontendHeader />
            <Box as='section' bg={`linear-gradient(rgba(0,0,0,.4),rgba(0,0,0,.4)),url(${herobg.src})`} bgSize='cover' mt={12}>
                <Container maxW='container.2xl' py={{ base: 16, lg: 104 }}>
                    <VStack color='white' textAlign='center' spacing={12}>
                        <HeroTitle>
                            <>Alle våre tjenester</>
                        </HeroTitle>
                    </VStack>
                </Container>
            </Box>
            <Box as='section' py={16}>
                <Container maxW='container.2xl'>
                    <Grid templateColumns={{ lg: 'repeat(2,1fr)' }} gap={10} mt={9}>

                        {servicesData?.data.map(service =>
                            <GridItem key={service?.id}>
                                <Skeleton isLoaded={isLoading === false ? true : false}>
                                    <SingleServiceListing
                                        imgBg={herobg}
                                        imageIcon={service?.imageIcon2}
                                        title={service?.name}
                                        url={`/tjenester/${service?.slug}`}
                                        path='../'
                                        desc='Leave the work to a professional dealer and expect a higher selling price than if you sell privately.Leave the work to a professional dealer and expect a higher selling price than if you sell privately.Leave the work to a professional dealer and expect a higher selling price than if you sell privately.'
                                    /></Skeleton>
                            </GridItem>
                        )}
                    </Grid>
                </Container>
            </Box>
            <Box as='section' bg={`linear-gradient(rgba(0,0,0,.4),rgba(0,0,0,.4)),url(${herobg.src})`} bgSize='cover' mt={12}>
                <Container maxW='container.2xl' py={{ base: 16, lg: 104 }} textAlign='center' color='white'>
                    <SectionTitle>
                        Boost up with us
                    </SectionTitle>
                    <Box mt={8}>
                        <PrimaryButton>Bestil Time</PrimaryButton>
                    </Box>
                </Container>
            </Box>
            <FAQSection></FAQSection>
            <NewAboutUs ></NewAboutUs>
            <InfoSec workshop={thisWorkshop} pt={8} pb={16} />
            <FrontendFooter />
        </>
    );
};

export default index;