import { EmailIcon, PhoneIcon } from '@chakra-ui/icons';
import { Box, Container, Flex, Grid, GridItem, Link, Text, VStack } from '@chakra-ui/react';
import { ClockIcon, LocationMarkerIcon } from '@heroicons/react/solid';
import Head from 'next/head';
import React from 'react';
import HeroTitle from '../../components/atoms/HeroTitle';
import GetServices from '../../hooks/GetServices';
import Blog from '../../sections/Blog/Blog';
import { FormMultistep } from '../../sections/Common/FormMultistep';
import FrontendFooter from '../../sections/Common/FrontendFooter';
import FrontendHeader from '../../sections/Common/FrontendHeader';
import InfoSec from '../../sections/verksteder/InfoSec';
import herobg from './.././../images/hero.png'

const index = () => {
    const thisWorkshop = {
        location: 'Tucson, Arizona 80210 501 Archwood Lane',
        mail: 'fana@fixbil.no',
        mobile: '2345434563',
        openingHours: 'Monday to Saturday (8 am - 12 pm)',
    }
    const { servicesData } = GetServices();
    return (
        <>
            <Head>
                <link rel="shortcut icon" href='./../favicon.svg' />
                <title>Fixbil - Bestill Time</title>
            </Head>
            <FrontendHeader />
            <Box as='section' bg={`linear-gradient(rgba(0,0,0,.4),rgba(0,0,0,.4)),url(${herobg.src})`} bgSize='cover' mt={12}>
                <Container maxW='container.2xl' py={{ base: 16, lg: 104 }}>
                    <VStack color='white' textAlign='center' spacing={12}>
                        <HeroTitle>
                            <>Bestill Time</>
                        </HeroTitle>
                    </VStack>
                </Container>
            </Box>
            <Box pt={16}>
                <Container maxW='container.2xl'>
                    <Box>
                        <Flex justify='space-between' align='center' maxW='800px' mx='auto'>
                            <Box>
                                <Flex boxShadow='2px 4px 10px rgba(0, 0, 0, 0.15)' background='#FF773D' height='38px' width='38px' borderRadius='100px' justify='center' align='center'>
                                    <Box background='#D9D9D9' height='14px' width='14px' borderRadius='100px'></Box>
                                </Flex>
                            </Box>
                            <Box borderTop='1px dashed #3976C8' width='100%'></Box>
                            <Box>
                                <Flex boxShadow='2px 4px 10px rgba(0, 0, 0, 0.15)' background='#FFFFFF' height='38px' width='38px' borderRadius='100px' justify='center' align='center'>
                                    <Box background='#D9D9D9' height='14px' width='14px' borderRadius='100px'></Box>
                                </Flex>
                            </Box>
                            <Box borderTop='1px dashed #3976C8' width='100%'></Box>
                            <Box>
                                <Flex boxShadow='2px 4px 10px rgba(0, 0, 0, 0.15)' background='#FFFFFF' height='38px' width='38px' borderRadius='100px' justify='center' align='center'>
                                    <Box background='#D9D9D9' height='14px' width='14px' borderRadius='100px'></Box>
                                </Flex>
                            </Box>
                        </Flex>
                    </Box>
                    <Flex justify='space-between' align='center' mt={8}>
                        <Box>
                            <Flex align='center' gap={3}>
                                <Text fontSize='90px' fontWeight={500} color='#FF9654'>1</Text>
                                <Text fontSize='30px' fontWeight={500} color='#4B4B4B'>Select service </Text>
                            </Flex>
                        </Box>
                        <Box>
                            <Flex align='center' gap={3}>
                                <Text fontSize='90px' fontWeight={500} color='rgba(75, 75, 75, 0.6)'>2</Text>
                                <Text fontSize='30px' fontWeight={500} color='#4B4B4B'>License Number</Text>
                            </Flex>
                        </Box>
                        <Box>
                            <Flex align='center' gap={3}>
                                <Text fontSize='90px' fontWeight={500} color='rgba(75, 75, 75, 0.6)'>3</Text>
                                <Text fontSize='30px' fontWeight={500} color='#4B4B4B'>Contact Details </Text>
                            </Flex>
                        </Box>
                    </Flex>
                </Container>
            </Box>
            <Box pt={10}>
                <Container maxW='container.2xl'>
                    <FormMultistep servicesData={servicesData}></FormMultistep>
                </Container>
            </Box>
            <InfoSec workshop={thisWorkshop} pb={16} />
            <FrontendFooter />
        </>
    );
};

export default index;