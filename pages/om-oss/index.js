import { EmailIcon, PhoneIcon } from '@chakra-ui/icons';
import { Box, Container, Divider, Flex, Grid, GridItem, Image, Link, Text, VStack } from '@chakra-ui/react';
import { ClockIcon, LocationMarkerIcon } from '@heroicons/react/solid';
import Head from 'next/head';
import React from 'react';
import BlogOrangeTitle from '../../components/atoms/BlogOrangeTitle';
import BlogTitle from '../../components/atoms/BlogTitle';
import HeroTitle from '../../components/atoms/HeroTitle';
import TextPrimary from '../../components/atoms/TextPrimary';
import { getServices } from '../../hooks/useServices';
import { getWorkshops } from '../../hooks/useWorkshops';
import Blog from '../../sections/Blog/Blog';
import FrontendFooter from '../../sections/Common/FrontendFooter';
import FrontendHeader from '../../sections/Common/FrontendHeader';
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
                <title>Om oss - Fixbil</title>
            </Head>
            <FrontendHeader services={services} />
            <Box as='section' bg={`linear-gradient(rgba(0,0,0,.4),rgba(0,0,0,.4)),url(${herobg.src})`} bgSize='cover' mt={12}>
                <Container maxW='container.2xl' py={{ base: 16, lg: 104 }}>
                    <VStack color='white' textAlign='center' spacing={12}>
                        <HeroTitle>
                            <>Om oss</><br />
                        </HeroTitle>
                    </VStack>
                </Container>
            </Box>
            <Box as='section' mt={12}>
                <Container maxW='container.2xl'>
                    {/* <Image src='' alt='' width='full' maxHeight='300px' objectFit='cover' borderRadius={8} />
                    <Divider borderTop='1px solid #000000' mt={12} mb={10}></Divider> */}
                    <Box maxW=''>
                        <BlogTitle>Velkommen til ditt lokale bilverksted i Bergen, Sotra og Lindås</BlogTitle>
                        <Text fontSize='18px' color='#4B4B4B' my={3}>
                            Hos Fixbil ønsker vi deg velkommen til våre 11 topp moderne bilverksteder i Bergen, Sotra og Lindås. Våre vennlige ansatte sørger for at du som kunde får en god opplevelse, og vi garanterer høy kvalitet på utført arbeid.
                        </Text>
                        <Text fontSize='18px' color='#4B4B4B' my={3}>Vi har stort fokus på teknologi og benytter kun det nyeste utstyret innen testapparater og elektronisk måleutstyr. Alle våre ansatte har høy fagkompetanse og vi legger dessuten sterk vekt på kvalitetssikring av alle reparasjoner og kontroller før bilen blir tilbakelevert til kunden. </Text>
                        <Text fontSize='18px' color='#4B4B4B' my={3}>Hos Fixbil får hver enkelt kunde personlig oppfølging, og vi går alltid nøye gjennom informasjon om pris og reparasjon før arbeidet utføres. Fixbil{`'`}s kompetente bilmekanikere har dessuten lang erfaring med en rekke ulike bilmerker og med kontinuerlig sertifisering og etterutdanning kan du være trygg på vi får jobben kvalitetsmessig og nøyaktig utført.</Text>
                        <BlogOrangeTitle>HOS OSS PÅ FIXBIL FÅR DU SAMME SERVICE, REPARASJONER OG GARANTI SOM PÅ ET MERKEVERKSTED. HAR DU NYBILGARANTI SÅ BLIR DEN IVARETATT HOS OSS.
                        </BlogOrangeTitle>
                        <BlogOrangeTitle color='#4B4B4B'>Verksted og Service</BlogOrangeTitle>
                        <Text fontSize='18px' color='#4B4B4B' my={3}>
                            Fixbil er en bilverkstedkjede som dekker hele spekteret av service og reparasjoner på alle bilmerker. Vårt arbeid utføres av spesialiserte mekanikere og vi garanterer både arbeid og bildeler til konkurransedyktige priser. Dessuten har vi spesialkompetansen og du kan være sikker på at det blir brukt utstyr av topp kvalitet når vi skal reparere bilen din. Du kan stole på at vi finner feilen og reparerer den til avtalt tid og pris!
                        </Text>

                        <BlogOrangeTitle color='#4B4B4B'>EU-Kontroll</BlogOrangeTitle>
                        <Text fontSize='18px' color='#4B4B4B' my={3}>Ved EU-kontroll gir våre sertifiserte mekanikere en nøyaktig og objektiv vurdering om bilens tilstand. Når du bestiller avtale på forhånd bruker vi ca. 60 minutter på å utføre kontrollen, og du kan alltid stole på at vi får jobben gjort til oppsatt tidspunkt. Dersom du ønsker dette kan vi også gi et uforpliktende tilbud på utbedring av eventuelle feil eller mangler som oppdages. <br />
                            Ta kontakt med en av våre hyggelige medarbeidere og bestill time i dag!</Text>
                    </Box>
                </Container>
            </Box>

            <Box as='section' py={16}>
                <Container maxW={{ base: '90%', md: 'container.2xl' }} background={`linear-gradient(180deg, #FF9355 0%, #FF9F4E 61.78%)`} px={{ lg: 0 }} mx='auto' borderRadius={8}>
                    <Grid templateColumns={{ sm: 'repeat(2,1fr)', lg: 'repeat(4,1fr)' }} color='#ffffff' fontSize={18} alignItems='center' >
                        <GridItem borderRight='1px solid #ffffff50' borderBottom={{ sm: '1px solid #ffffff50', lg: '1px solid transparent' }} p={5} height='100%'>
                            <Flex align='center' gap={3} height='100%'>
                                <Box><LocationMarkerIcon width={30} /></Box>
                                <Box>
                                    <Text fontSize={18}>{thisWorkshop?.location}</Text>
                                </Box>
                            </Flex>
                        </GridItem>
                        <GridItem borderRight='1px solid #ffffff50' borderBottom={{ sm: '1px solid #ffffff50', lg: '1px solid transparent' }} p={5} height='100%'>
                            <Flex align='center' gap={3} height='100%'>
                                <Box><EmailIcon width={30} /></Box>
                                <Box>
                                    <Text fontSize={18}><Link href={`mailto:${thisWorkshop[0]?.mail}`}>{thisWorkshop?.mail}</Link></Text>
                                </Box>
                            </Flex>
                        </GridItem>
                        <GridItem borderRight='1px solid #ffffff50' p={5} height='100%'>
                            <Flex align='center' gap={3} justify='' height='100%'>
                                <Box><PhoneIcon width={30} /></Box>
                                <Box>
                                    <Text fontSize={18}><Link href={`tel:${thisWorkshop[0]?.mobile}`}>{thisWorkshop?.mobile}</Link></Text>
                                </Box>
                            </Flex>
                        </GridItem>
                        <GridItem borderRight='1px solid #ffffff50' p={5} height='100%'>
                            <Flex align='center' gap={3} height='100%'>
                                <Box><ClockIcon width={30} /></Box>
                                <Box>
                                    <Text fontSize={18}>{thisWorkshop?.openingHours}</Text>
                                </Box>
                            </Flex>
                        </GridItem>
                    </Grid>
                </Container>

            </Box>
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