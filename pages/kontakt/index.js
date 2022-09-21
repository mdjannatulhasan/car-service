import { EmailIcon, PhoneIcon } from '@chakra-ui/icons';
import { Box, Container, Flex, Grid, GridItem, Link, Text, VStack } from '@chakra-ui/react';
import { ClockIcon, LocationMarkerIcon } from '@heroicons/react/solid';
import Head from 'next/head';
import React from 'react';
import HeroTitle from '../../components/atoms/HeroTitle';
import TextPrimary from '../../components/atoms/TextPrimary';
import MyMap from '../../components/GoogleMap/MyMap';
import ContactForm from '../../components/molecules/verksteder/ContactForm';
import { getServices } from '../../hooks/useServices';
import { getWorkshops } from '../../hooks/useWorkshops';
import Blog from '../../sections/Blog/Blog';
import FrontendFooter from '../../sections/Common/FrontendFooter';
import FrontendHeader from '../../sections/Common/FrontendHeader';
import InfoSec from '../../sections/verksteder/InfoSec';
import herobg from './.././../images/hero.png'

const index = ({ services, workshops }) => {
    const thisWorkshop = {
        location: 'Fanavegen 15, 5221 Nesttun',
        mail: 'post@fixbil.no',
        mobile: '06066',
        openingHours: 'Mandag til Fredag 08:00 - 16:00',
    }
    return (
        <>
            <Head>
                <link rel="shortcut icon" href='./../favicon.svg' />
                <title>Fixbil - Kontakt oss</title>
            </Head>
            <FrontendHeader services={services} />
            <Box as='section' bg={`linear-gradient(rgba(0,0,0,.4),rgba(0,0,0,.4)),url(${herobg.src})`} bgSize='cover' mt={14}>
                <Container maxW='container.2xl' py={{ base: 16, lg: 104 }}>
                    <VStack color='white' textAlign='center' spacing={12}>
                        <HeroTitle>
                            <>Kontakt oss</>
                        </HeroTitle>
                    </VStack>
                </Container>
            </Box>
            <Box>
                <Container maxW='container.2xl' py={{ base: 16, lg: 16 }} color='#262125'>
                    <Text fontSize='30px' fontWeight='600' mb={6}>Kontakt <>oss</></Text>
                    <Grid templateColumns={{ sm: 'repeat(1,1fr)', lg: 'repeat(5,1fr)' }} gap={9}>
                        <GridItem colSpan={{ lg: 3 }} order={{ base: 2, lg: 1 }}>

                            <ContactForm></ContactForm>
                        </GridItem>
                        <GridItem colSpan={{ lg: 2 }} maxW='400px' order={{ base: 1, lg: 2 }}>
                            <Text fontSize='30px' fontWeight='600' lineHeight={'20px'} mb={6} display={{ base: 'none', lg: 'block' }}>Besøk oss</Text>
                            <Text>Besøk oss på en av våre lokale verksteder eller ring oss om du lurer på noe.</Text>
                            <Grid fontSize={18} alignItems='center' gap={4} mt={7}>
                                <GridItem>
                                    <Flex align='center' gap={3} height='100%'>
                                        <Box color='brand.400'><LocationMarkerIcon width={30} /></Box>
                                        <Box>
                                            <Text fontSize={18}>{thisWorkshop?.location}</Text>
                                        </Box>
                                    </Flex>
                                </GridItem>
                                <GridItem>
                                    <Flex align='center' gap={3} height='100%'>
                                        <Box color='brand.400'><EmailIcon width={30} /></Box>
                                        <Box>
                                            <Text fontSize={18}><Link href={`mailto:${thisWorkshop[0]?.mail}`}>{thisWorkshop?.mail}</Link></Text>
                                        </Box>
                                    </Flex>
                                </GridItem>
                                <GridItem>
                                    <Flex align='center' gap={3} justify='' height='100%'>
                                        <Box color='brand.400'><PhoneIcon width={30} /></Box>
                                        <Box>
                                            <Text fontSize={18}><Link href={`tel:${thisWorkshop[0]?.mobile}`}>{thisWorkshop?.mobile}</Link></Text>
                                        </Box>
                                    </Flex>
                                </GridItem>
                            </Grid>
                        </GridItem>
                    </Grid>
                </Container>
            </Box>

            <Box as='section' pb={16}>
                <Container maxW={{ base: 'container.2xl' }}>
                    <Box height='300px' borderRadius={8} overflow='hidden' >
                        <MyMap address={thisWorkshop?.location}></MyMap>
                    </Box>
                </Container></Box>
            <InfoSec workshop={thisWorkshop} pt='0px' pb={16} hidden='none' />
            <FrontendFooter services={services} workshops={workshops} />
        </>
    );
};

export default index;
export async function getServerSideProps(context) {
    const services = await getServices();
    const workshops = await getWorkshops();
    return {
        props: { services, workshops },
    }
}