import { EmailIcon, PhoneIcon } from '@chakra-ui/icons';
import { Box, Container, Flex, Grid, GridItem, Link, Text, VStack } from '@chakra-ui/react';
import Head from 'next/head';
import React, { useState } from 'react';
import HeroTitle from '../../components/atoms/HeroTitle';
import { getFeaturedServices } from '../../hooks/useFeaturedServices';
import { getServices } from '../../hooks/useServices';
import { getTestimonials } from '../../hooks/useTestimonials';
import useWorkshops, { getWorkshops } from '../../hooks/useWorkshops';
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
            <Box pt={20} maxW={{ base: '80%', lg: 'auto' }} mx='auto'>
                <Container maxW='container.2xl' >
                    <Box>
                        <Flex justify='space-between' align='center' maxW='800px' mx='auto'>
                            <Box position='relative'>
                                <Text fontSize={{ base: 16, lg: '20px' }} fontWeight={500} color='#4B4B4B' position='absolute' w='183px' transform={{ base: 'translateX(-17%)', lg: 'translateX(-20%)' }} top={{ base: '-45px', lg: '-35px' }}>Velg service </Text>
                                <Flex boxShadow='2px 4px 10px rgba(0, 0, 0, 0.15)' background='#58F266' height='38px' width='38px' borderRadius='100px' justify='center' align='center'>
                                    <Box background={'#ffffff' || '#D9D9D9'} height='14px' width='14px' borderRadius='100px'></Box>
                                </Flex>
                            </Box>
                            <Box borderTop='1px dashed' borderColor={step >= 2 ? '#58F266' : '#3976C8'} width='100%'></Box>
                            <Box position='relative'>
                                <Text fontSize={{ base: 16, lg: '20px' }} fontWeight={500} color='#4B4B4B' position='absolute' w='183px' transform={{ base: 'translateX(-18%)', lg: 'translateX(-22%)' }} top={{ base: '-45px', lg: '-35px' }}>Skiltnummer</Text>
                                <Flex boxShadow='2px 4px 10px rgba(0, 0, 0, 0.15)' background={step >= 2 ? '#58F266' : '#FFFFFF'} height='38px' width='38px' borderRadius='100px' justify='center' align='center'>
                                    <Box background={step >= 2 ? '#ffffff' : '#D9D9D9'} height='14px' width='14px' borderRadius='100px'></Box>
                                </Flex>
                            </Box>
                            <Box borderTop='1px dashed' borderColor={step >= 3 ? '#58F266' : '#3976C8'} width='100%'></Box>
                            <Box position='relative'>
                                <Text fontSize={{ base: 16, lg: '20px' }} fontWeight={500} color='#4B4B4B' position='absolute' w={{ lg: '183px' }} transform={{ base: 'translateX(-30%)', lg: 'translateX(-37%)' }} top={{ base: '-55px', lg: '-35px' }} textAlign='center'>Fullfør bestillingen </Text>
                                <Flex boxShadow='2px 4px 10px rgba(0, 0, 0, 0.15)' background={step >= 3 ? '#58F266' : '#FFFFFF'} height='38px' width='38px' borderRadius='100px' justify='center' align='center'>
                                    <Box background={step >= 3 ? '#ffffff' : '#D9D9D9'} height='14px' width='14px' borderRadius='100px'></Box>
                                </Flex>
                            </Box>
                        </Flex>
                    </Box>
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