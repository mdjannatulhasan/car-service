import { EmailIcon, PhoneIcon } from '@chakra-ui/icons';
import { Box, Container, Flex, Grid, GridItem, Link, Text, VStack } from '@chakra-ui/react';
import Head from 'next/head';
import React, { useState } from 'react';
import HeroTitle from '../../components/atoms/HeroTitle';
import { getFeaturedServices } from '../../hooks/useFeaturedServices';
import { getServices } from '../../hooks/useServices';
import { getTestimonials } from '../../hooks/useTestimonials';
import useWorkshops, { getWorkshops } from '../../hooks/useWorkshops';
import Blog from '../../sections/Blog/Blog';
import { FormMultistep } from '../../sections/Common/FormMultistep';
import FrontendFooter from '../../sections/Common/FrontendFooter';
import FrontendHeader from '../../sections/Common/FrontendHeader';
import InfoSec from '../../sections/verksteder/InfoSec';
import herobg from './.././../images/hero.png'

const Index = ({ services, workshops }) => {
    const [step, setStep] = useState(1);
    const thisWorkshop = {
        location: 'Fanavegen 15, 5221 Nesttun',
        mail: 'fanadekk@fixbil.no',
        mobile: '06066',
        openingHours: 'Mandag til Fredag 08:00 - 16:00',
    }
    const increaseStep = () => {
        let newStep = step + 1;
        setStep(newStep);
    }
    const decreaseStep = () => {
        let newStep = step - 1;
        setStep(newStep);
    }
    return (
        <>
            <Head>
                <link rel="shortcut icon" href='./../favicon.svg' />
                <title>Fixbil - Bestill Time</title>
            </Head>
            <FrontendHeader services={services} />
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
                                <Flex boxShadow='2px 4px 10px rgba(0, 0, 0, 0.15)' background='#58F266' height='38px' width='38px' borderRadius='100px' justify='center' align='center'>
                                    <Box background={'#ffffff' || '#D9D9D9'} height='14px' width='14px' borderRadius='100px'></Box>
                                </Flex>
                            </Box>
                            <Box borderTop='1px dashed #3976C8' width='100%'></Box>
                            <Box>
                                <Flex boxShadow='2px 4px 10px rgba(0, 0, 0, 0.15)' background={step >= 2 ? '#58F266' : '#FFFFFF'} height='38px' width='38px' borderRadius='100px' justify='center' align='center'>
                                    <Box background={step >= 2 ? '#ffffff' : '#D9D9D9'} height='14px' width='14px' borderRadius='100px'></Box>
                                </Flex>
                            </Box>
                            <Box borderTop='1px dashed #3976C8' width='100%'></Box>
                            <Box>
                                <Flex boxShadow='2px 4px 10px rgba(0, 0, 0, 0.15)' background={step >= 3 ? '#58F266' : '#FFFFFF'} height='38px' width='38px' borderRadius='100px' justify='center' align='center'>
                                    <Box background={step >= 3 ? '#ffffff' : '#D9D9D9'} height='14px' width='14px' borderRadius='100px'></Box>
                                </Flex>
                            </Box>
                        </Flex>
                    </Box>
                    <Flex justify='space-between' align='center' mt={8} maxW='1050px' mx={'auto'} display={{ base: 'none', lg: 'flex' }}>
                        <Box>
                            <Flex align='center' gap={3}>
                                <Text fontSize='80px' fontWeight={500} color='#FF9654'>1</Text>
                                <Text fontSize={{ base: 18, lg: '20px' }} fontWeight={500} color='#4B4B4B'>Velg service </Text>
                            </Flex>
                        </Box>
                        <Box>
                            <Flex align='center' gap={3}>
                                <Text fontSize='80px' fontWeight={500} color={step >= 2 ? '#FF9654' : 'rgba(75, 75, 75, 0.6)'}>2</Text>
                                <Text fontSize={{ base: 18, lg: '20px' }} fontWeight={500} color='#4B4B4B'>Skiltnummer</Text>
                            </Flex>
                        </Box>
                        <Box>
                            <Flex align='center' gap={3}>
                                <Text fontSize='80px' fontWeight={500} color={step >= 3 ? '#FF9654' : 'rgba(75, 75, 75, 0.6)'}>3</Text>
                                <Text fontSize={{ base: 18, lg: '20px' }} fontWeight={500} color='#4B4B4B'>Fullfør bestillingen </Text>
                            </Flex>
                        </Box>
                    </Flex>
                </Container>
            </Box>
            <Box pt={10} pb={16}>
                <Container maxW='container.2xl'>
                    <FormMultistep workshopData={workshops} servicesData={services} increaseStep={increaseStep} decreaseStep={decreaseStep} step={step}></FormMultistep>
                </Container>
            </Box>
            <FrontendFooter services={services} workshops={workshops} />
        </>
    );
};

export default Index;

export async function getServerSideProps(context) {
    const services = await getServices();
    const workshops = await getWorkshops();
    return {
        props: { services, workshops },
    }
}