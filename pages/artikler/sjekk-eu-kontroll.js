import { EmailIcon, PhoneIcon } from '@chakra-ui/icons';
import { Box, Container, Divider, Flex, Grid, GridItem, Image, Link, Text, VStack } from '@chakra-ui/react';
import { ClockIcon, LocationMarkerIcon } from '@heroicons/react/solid';
import Head from 'next/head';
import React from 'react';
import HeroTitle from '../../components/atoms/HeroTitle';
import { getServices } from '../../hooks/useServices';
import { getWorkshops } from '../../hooks/useWorkshops';
import FrontendFooter from '../../sections/Common/FrontendFooter';
import FrontendHeader from '../../sections/Common/FrontendHeader';
import herobg from './.././../images/hero.png'
import blog3 from './.././../images/Blog3.png'
import BlogTitle from '../../components/atoms/BlogTitle';
import BlogOrangeTitle from '../../components/atoms/BlogOrangeTitle';
import ThreeBlogItems from '../../sections/Landing/ThreeBlogItems';


const artikler3 = ({ services, workshops }) => {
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
                <title>Fixbil - Sjekk eu-kontroll</title>
            </Head>
            <FrontendHeader services={services} />
            <Box as='section' bg={`linear-gradient(rgba(0,0,0,.4),rgba(0,0,0,.4)),url(${herobg.src})`} bgSize='cover' mt={12}>
                <Container maxW='container.2xl' py={{ base: 16, lg: 104 }}>
                    <VStack color='white' textAlign='center' spacing={12}>
                        <HeroTitle>
                            <>Sjekk eu kontroll</><br />
                        </HeroTitle>
                    </VStack>
                </Container>
            </Box>

            <Box as='section' mt={12}>
                <Container maxW='container.2xl'>
                    <Image src={blog3.src} alt='' width='full' maxHeight='300px' objectFit='cover' borderRadius={8} />
                    <Divider borderTop='1px solid #000000' mt={12} mb={10}></Divider>
                    <Box maxW=''>
                        <BlogTitle>Dette stryker 3 av 10 biler av på EU-kontroll</BlogTitle>
                        <Text fontSize='18px' color='#4B4B4B' my={3}>
                            Om lag 30 prosent av norske biler har feil med lysene når de kommer til EU-kontroll, viser nye tall. Halvparten av feilene gjelder bilens hovedlys.
                        </Text>
                        <Text color='#4B4B4B' my={3}>– Av de 422.451 lette kjøretøyene som gjennomgikk periodisk kontroll i perioden fra ny instruks trådte i kraft 8. juni og frem til 19. oktober, hadde 15 prosent feil knyttet til hovedlys, sier Leif Magne Halvorsen, overingeniør i Vegdirektoratet, seksjon tilsyn og kontroll.</Text>
                        <BlogOrangeTitle>30 prosent har lysfeil på EU-kontroll</BlogOrangeTitle>
                        <Text color='#4B4B4B' my={3}>Kontroll av lys inkluderer baklys, parklys, blinklys, tåkelys, lys for kjennemerke, ryggelys og ekstralys, i tillegg til hovedlysene. Rundt 30 prosent av de kontrollerte bilene hadde en eller flere lysfeil.</Text>
                        <Text color='#4B4B4B' my={3}>– Dette er en situasjon vi ikke kan slå oss til ro med. Lysfeil gir trafikkrisiko, og særlig i den mørke årstiden, sier Arild Hansen, daglig leder i Autobransjens Leverandørforening (ABL).</Text>
                        <Text color='#4B4B4B' my={3}>Hans råd er en grundig sjekk av lys og sikt nå i overgangen mellom høst og vinter.</Text>
                        <Text color='#4B4B4B' my={3}>– Det er viktig å kontrollere at alle pærer virker som de skal, at lykteglassene er i orden, at vindusviskerbladene er bra og at rutene er rene og hele. Du blir fortere blendet hvis frontruta er skitten eller har skader, sier Hansen.</Text>

                        <BlogOrangeTitle>Du kan oppgradere bilens utstyr</BlogOrangeTitle>
                        <Text color='#4B4B4B' my={3}>Flere virkemidler kan tas i bruk for å utstyre bilen med bedre lys. </Text>
                        <Text color='#4B4B4B' my={3}>– De fleste bruker fortsatt standard halogenpærer, og på det området har kvalitetsutviklingen vært voldsom. Ved å bytte til det beste kan effektforbedringen utgjøre fra 30 til 130 prosent, sier Børre Kristoffersen, markedssjef i Hellanor, som leverer lysutstyr til bilmarkedet.</Text>
                        <Text color='#4B4B4B' my={3}>Pærene kan også fås med lystoner som er mer lik dagslys enn før, slik at opplevelsen av god sikt øker. I tillegg kan ettermontering av ekstralys være aktuelt. Hellanor merker stor etterspørsel i Nord-Norge og blant yrkessjåfører, men mener norske årstider burde tilsi at enda flere velger en slik løsning.</Text>
                        <Text color='#4B4B4B' my={3}>– Da er det først og fremst fjernlys som er aktuelt. Enten man går til et utsalgssted eller handler på nett, er det viktig å holde seg til pærer og lykter som er godkjent til bruk på vei, sier Kristoffersen.</Text>

                        <BlogOrangeTitle>Dårligere syn merkes først bak rattet</BlogOrangeTitle>
                        <Text color='#4B4B4B' my={3}>Dårlig sikt på mørke veier er spesielt farlig for middelaldrende og eldre sjåfører, ifølge optiker Kari Line Langkaas i Alliance Optikk Midt-Telemark.</Text>
                        <Text color='#4B4B4B' my={3}>– Kontrastsynet vårt reduseres med alderen. Vi ser etter hvert dårligere i mørket og synsfeltet blir endret. Også evnen til å tolke fart og bevegelsesretning forandres. Dermed blir reaksjonsevnen svakere, sier Langkaas.</Text>
                        <Text color='#4B4B4B' my={3}>En 40-åring trenger dobbelt så mye lys som en 20-åring for å se det samme, ifølge optikeren. En 60-åring trenger tre ganger så mye.</Text>
                        <Text color='#4B4B4B' my={3}>– Mange av dem som kommer til oss forteller at de først merker synssvekkelsen bak rattet. Nye Alliance-kunder fyller ut et skjema som kartlegger situasjonen deres. De fleste som har passert 40 krysser av for at bilkjøring på kvelden kan være et problem.</Text>
                        <Text color='#4B4B4B' my={3}>En bil som er godt klargjort for mørkekjøring kombinert med riktige briller eller kontaktlinser gir den best mulige løsningen på sjåførproblemene, mener Kari Line Langkaas. </Text>

                        <Text color='#4B4B4B' fontStyle='italic' mt={8} mb={3}>Kilde: Konkurransetilsynet</Text>

                        <Box pl={4} borderLeft='4px solid' borderLeftColor='brand.btn'>
                            <BlogOrangeTitle>FAKTABOKS</BlogOrangeTitle>
                            <Grid templateColumns={{ base: 'repeat(1, 1fr)', lg: 'repeat(2, 1fr)' }} gap={4} mt={4}>
                                <GridItem>
                                    <Flex maxW='500px'>
                                        <Box pt='4px' mr={2}>
                                            <svg width="16" height="15" viewBox="0 0 16 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <rect width="16" height="15" fill="#FF773D" />
                                            </svg>
                                        </Box>
                                        En 40-åring trenger dobbelt så mye lys som en 20-åring for å se det samme.
                                    </Flex>
                                </GridItem>
                                <GridItem>
                                    <Flex maxW='500px'>
                                        <Box pt='4px' mr={2}>
                                            <svg width="16" height="15" viewBox="0 0 16 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <rect width="16" height="15" fill="#FF773D" />
                                            </svg>
                                        </Box>
                                        En 60-åring trenger tre ganger så mye lys som en 20-åring for å se det samme.
                                    </Flex>
                                </GridItem>
                                <GridItem>
                                    <Flex maxW='500px'>
                                        <Box pt='4px' mr={2}>
                                            <svg width="16" height="15" viewBox="0 0 16 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <rect width="16" height="15" fill="#FF773D" />
                                            </svg>
                                        </Box>
                                        3 av 10 biler har lysfeil når de kommer til EU-kontroll.
                                    </Flex>
                                </GridItem>
                                <GridItem>
                                    <Flex maxW='500px'>
                                        <Box pt='4px' mr={2}>
                                            <svg width="16" height="15" viewBox="0 0 16 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <rect width="16" height="15" fill="#FF773D" />
                                            </svg>
                                        </Box>
                                        Halvparten av feilene er knyttet til hovedlys.
                                    </Flex>
                                </GridItem>
                            </Grid>
                        </Box>
                    </Box>
                    <Divider borderTop='1px solid #000000' mt={12} mb={10}></Divider>
                    <ThreeBlogItems />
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

export default artikler3;

export async function getServerSideProps(context) {
    const services = await getServices();
    const workshops = await getWorkshops();
    return {
        props: { services, workshops },
    }
}