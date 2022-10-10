import { EmailIcon, PhoneIcon } from '@chakra-ui/icons';
import { Box, Container, Divider, Flex, Grid, GridItem, Image, Link, Text, VStack } from '@chakra-ui/react';
import { ClockIcon, LocationMarkerIcon } from '@heroicons/react/solid';
import Head from 'next/head';
import React from 'react';
import HeroTitle from '../../components/atoms/HeroTitle';
import TextPrimary from '../../components/atoms/TextPrimary';
import { getServices } from '../../hooks/useServices';
import { getWorkshops } from '../../hooks/useWorkshops';
import Blog from '../../sections/Blog/Blog';
import FrontendFooter from '../../sections/Common/FrontendFooter';
import FrontendHeader from '../../sections/Common/FrontendHeader';
import herobg from './.././../images/hero.png'
import blog1 from './.././../images/Blog1.png'
import BlogTitle from '../../components/atoms/BlogTitle';
import BlogOrangeTitle from '../../components/atoms/BlogOrangeTitle';
import BlogGridItem from '../../components/molecules/Blog/BlogGridItem';


const artikler1 = ({ services, workshops }) => {
    const thisWorkshop = {
        location: 'Fanavegen 15, 5221 Nesttun',
        mail: 'fanadekk@fixbil.no',
        mobile: '06066',
        openingHours: 'Mandag til Fredag 08:00 - 16:00',
    }
    return (
        <>
            <Head>
                <link rel="shortcut icon" href='./../favicon.svg' />
                <title>Fixbil - Artikler</title>
            </Head>
            <FrontendHeader services={services} />
            <Box as='section' bg={`linear-gradient(rgba(0,0,0,.4),rgba(0,0,0,.4)),url(${herobg.src})`} bgSize='cover' mt={12}>
                <Container maxW='container.2xl' py={{ base: 16, lg: 104 }}>
                    <VStack color='white' textAlign='center' spacing={12}>
                        <HeroTitle>
                            <>Artikler 1</><br />
                        </HeroTitle>
                    </VStack>
                </Container>
            </Box>

            <Box as='section' mt={12}>
                <Container maxW='container.2xl'>
                    <Image src={blog1.src} alt='' width='full' maxHeight='300px' objectFit='cover' borderRadius={8} />
                    <Divider borderTop='1px solid #000000' mt={12} mb={10}></Divider>
                    <Box maxW=''>
                        <BlogTitle>Alt du må vite om dekkskift</BlogTitle>
                        <Text fontSize='18px' color='#4B4B4B' my={3}>
                            Det er ikke alltid like enkelt å vite når du må skifte dekk. Følger du ikke med kan det fort bli farlig og dyrt. Her er en kjapp oversikt over når og hvorfor du må skifte dekk i Norge.
                        </Text>
                        <BlogOrangeTitle>Vinterdekk</BlogOrangeTitle>
                        <Text color='#4B4B4B' my={3}>Det er ikke lov å kjøre med piggdekk fra første mandag etter 2. Påskedag, til og med 31. oktober. I Nordland, Troms og Finnmark gjelder reglene fra og med 1. mai til og med 15. oktober. Utenom dette må du som bileier skifte dekk etter forholdene. </Text>
                        <BlogOrangeTitle>Slitasje</BlogOrangeTitle>
                        <Text color='#4B4B4B' my={3}>Dekk slites fort ut, og redusert spordybde på dekkene betyr dårligere veigrep og risiko for vannplaning. Derfor er minstekravet for mønsterdekk 3 mm om vinteren og 1.6 mm om sommeren. Sjekk derfor spordybden jevnlig og bytt dekk i god tid før du når minstekravet.</Text>
                        <BlogOrangeTitle>Aldring</BlogOrangeTitle>
                        <Text color='#4B4B4B' my={3}>Gummi blir hardere jo eldre det blir. Det betyr at dekkene får et dårligere feste på veien. Derfor burde ikke dekkene være eldre enn fem år. Du kan selv sjekke hvor gamle de er. På rammen nærmest felgen står det fire sifre. De to første er uken de ble produsert, og de to siste er året. Dekkene kan holde lenger hvis de er lagret forsvarlig. Spør derfor om dokumentasjon ved kjøp av eldre dekk.</Text>
                        <Text color='#4B4B4B' my={3}>Hos Fixbil skifter vi dekk til alle person- og varebiler. Mange Fixbil-verksteder tilbyr også dekkhotell, sikker lagring og vedlikehold av dekkene. Finn din nærmeste Fixbil og bestill dekkskift her.</Text>
                    </Box>
                    <Divider borderTop='1px solid #000000' mt={12} mb={10}></Divider>
                    <Grid templateColumns={{ lg: 'repeat(3,1fr)' }} gap={8} pt={12}>
                        <GridItem><BlogGridItem imageSrc={blog1} /></GridItem>
                        <GridItem><BlogGridItem imageSrc={blog1} /></GridItem>
                        <GridItem><BlogGridItem imageSrc={blog1} /></GridItem>
                    </Grid>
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

export default artikler1;

export async function getServerSideProps(context) {
    const services = await getServices();
    const workshops = await getWorkshops();
    return {
        props: { services, workshops },
    }
}