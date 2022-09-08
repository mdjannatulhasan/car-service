import { EmailIcon, PhoneIcon } from '@chakra-ui/icons';
import { Box, Container, Flex, Grid, GridItem, Link, Text, VStack } from '@chakra-ui/react';
import { ClockIcon, LocationMarkerIcon } from '@heroicons/react/solid';
import Head from 'next/head';
import React from 'react';
import HeroTitle from '../../components/atoms/HeroTitle';
import TextPrimary from '../../components/atoms/TextPrimary';
import ContactForm from '../../components/molecules/verksteder/ContactForm';
import Blog from '../../sections/Blog/Blog';
import FrontendFooter from '../../sections/Common/FrontendFooter';
import FrontendHeader from '../../sections/Common/FrontendHeader';
import herobg from './.././../images/hero.png'

const index = () => {
    const thisWorkshop = {
        location: 'Tucson, Arizona 80210 501 Archwood Lane',
        mail: 'fana@fixbil.no',
        mobile: '2345434563',
        openingHours: 'Monday to Saturday (8 am - 12 pm)',
    }
    return (
        <>
            <Head>
                <link rel="shortcut icon" href='./../favicon.svg' />
                <title>Fixbil - Kontakt</title>
            </Head>
            <FrontendHeader />
            <Box as='section' bg={`linear-gradient(rgba(0,0,0,.4),rgba(0,0,0,.4)),url(${herobg.src})`} bgSize='cover' mt={14}>
                <Container maxW='container.2xl' py={{ base: 16, lg: 104 }}>
                    <VStack color='white' textAlign='center' spacing={12}>
                        <HeroTitle>
                            <TextPrimary>Kontakt</TextPrimary>
                        </HeroTitle>
                    </VStack>
                </Container>
            </Box>
            <Box>
                <Container maxW='container.2xl' py={{ base: 16, lg: 16 }} color='#262125'>
                    <Grid templateColumns={{ sm: 'repeat(1,1fr)', lg: 'repeat(5,1fr)' }} gap={9} alignItems='center'>
                        <GridItem colSpan={{ lg: 3 }} order={{ base: 2, lg: 1 }}>
                            <Text fontSize='30px' fontWeight='600' mb={6}>Contact <TextPrimary>Us</TextPrimary></Text>
                            <ContactForm></ContactForm>
                        </GridItem>
                        <GridItem colSpan={{ lg: 2 }} maxW='400px' order={{ base: 1, lg: 2 }}>
                            <Text fontSize='30px' fontWeight='600' mb={6}>Our Address </Text>
                            <Text>Leave the work to a professional dealer and expect a higher selling price than if you sell privately</Text>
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
            <FrontendFooter />
        </>
    );
};

export default index;