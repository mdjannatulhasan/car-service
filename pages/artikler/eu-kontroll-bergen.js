import { EmailIcon, PhoneIcon } from '@chakra-ui/icons';
import { Box, Container, Divider, Flex, Grid, GridItem, Image, Link, List, ListItem, Text, UnorderedList, VStack } from '@chakra-ui/react';
import { ClockIcon, LocationMarkerIcon, StopIcon } from '@heroicons/react/solid';
import Head from 'next/head';
import React from 'react';
import HeroTitle from '../../components/atoms/HeroTitle';
import { getServices } from '../../hooks/useServices';
import { getWorkshops } from '../../hooks/useWorkshops';
import FrontendFooter from '../../sections/Common/FrontendFooter';
import FrontendHeader from '../../sections/Common/FrontendHeader';
import herobg from './.././../images/hero.png'
import blog2 from './.././../images/Blog2.png'
import BlogTitle from '../../components/atoms/BlogTitle';
import BlogOrangeTitle from '../../components/atoms/BlogOrangeTitle';
import ThreeBlogItems from '../../sections/Landing/ThreeBlogItems';


const artikler2 = ({ services, workshops }) => {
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
                <title>Fixbil - Eu kontroll bergen</title>
            </Head>
            <FrontendHeader services={services} />
            <Box as='section' bg={`linear-gradient(rgba(0,0,0,.4),rgba(0,0,0,.4)),url(${herobg.src})`} bgSize='cover' mt={12}>
                <Container maxW='container.2xl' py={{ base: 16, lg: 104 }}>
                    <VStack color='white' textAlign='center' spacing={12}>
                        <HeroTitle>
                            <>Eu kontroll bergen</><br />
                        </HeroTitle>
                    </VStack>
                </Container>
            </Box>

            <Box as='section' mt={12}>
                <Container maxW='container.2xl'>
                    <Image src={blog2.src} alt='' width='full' maxHeight='400px' objectFit='cover' borderRadius={8} />
                    <Divider borderTop='1px solid #000000' mt={12} mb={10}></Divider>
                    <Box maxW=''>
                        <BlogTitle>7 ting du kan fikse selv før EU-kontrollen</BlogTitle>
                        <Text fontSize='18px' color='#4B4B4B' my={3}>
                            Moderne biler er veldig tekniske og kan regnes for å være rullende datamaskiner. Derfor kreves det teknisk spesialkompetanse for å utbedre eventuelle feil og mangler, noe de færreste av oss har. Heldigvis finnes det fortsatt enkelte ting du kan sjekke og fikse selv for å spare litt penger.
                        </Text>
                        <Text color='#4B4B4B' my={3}>Lurer du på når du skal ha kontroll?</Text>
                        <BlogOrangeTitle>Dette skal du se etter: </BlogOrangeTitle>
                        <UnorderedList my={3}>
                            <ListItem>
                                Se at lyspærer virker</ListItem>
                            <ListItem>Vindusviskerne skal virke i alle trinn og pusse rent</ListItem>
                            <ListItem>Sjekk at alle hjulboltene er på plass</ListItem>
                            <ListItem>Ha vognkortet klart</ListItem>
                            <ListItem>Sjekk at du har påbudt varseltrekant i bilen</ListItem>
                            <ListItem>Ha en ren og ryddig bil</ListItem>
                            <ListItem>Sørg for at du har refleksvest i bilen</ListItem>
                        </UnorderedList>
                        <Text color='#4B4B4B' my={5}><Link href='/bestill-time' textDecoration={'underline'}>TRYKK HER</Link> for bestilling av eu-kontroll til din bil hos Fixbil</Text>

                        <Box pl={4} borderLeft='4px solid' borderLeftColor='brand.btn'>
                            <BlogOrangeTitle>FAKTABOKS</BlogOrangeTitle>
                            <Flex maxW='500px' mt={3}>
                                <Box pt='4px' mr={2}>
                                    <svg width="16" height="15" viewBox="0 0 16 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <rect width="16" height="15" fill="#FF773D" />
                                    </svg>
                                </Box>
                                EU-kontroll er noe alle biler må gjennom for å sikre en tryggere og mer miljøvennlig bilpark. Kontrollen utføres annen hvert år etter de første fire årene, og du er selv ansvarlig for å undersøke når det er på tide med EU-kontroll på din bil. Datoen bestemmes av det siste tallet i bilskiltet.</Flex>
                        </Box>
                    </Box>
                    <Divider borderTop='1px solid #000000' mt={16} mb={10}></Divider>
                    <ThreeBlogItems></ThreeBlogItems>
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

export default artikler2;

export async function getServerSideProps(context) {
    const services = await getServices();
    const workshops = await getWorkshops();
    return {
        props: { services, workshops },
    }
}