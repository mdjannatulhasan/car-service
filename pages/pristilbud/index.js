import { Box, Container, Flex, Text, VStack } from '@chakra-ui/react';
import Head from 'next/head';
import React, { useState } from 'react';
import HeroTitle from '../../components/atoms/HeroTitle';
import { getServices } from '../../hooks/useServices';
import useWorkshops, { getWorkshops } from '../../hooks/useWorkshops';
import FrontendFooter from '../../sections/Common/FrontendFooter';
import FrontendHeader from '../../sections/Common/FrontendHeader';
import { PristilbudForm } from '../../sections/Common/PristilbudForm';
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
                <title>Fixbil - Pristilbud</title>
            </Head>
            <FrontendHeader services={services} />
            <Box as='section' bg={`linear-gradient(rgba(0,0,0,.4),rgba(0,0,0,.4)),url(${herobg.src})`} bgSize='cover' mt={12}>
                <Container maxW='container.2xl' py={{ base: 16, lg: 104 }}>
                    <VStack color='white' textAlign='center' spacing={12}>
                        <HeroTitle>
                            <>Pristilbud</>
                        </HeroTitle>
                    </VStack>
                </Container>
            </Box>
            <Box pt={20} maxW={{ base: '80%', lg: '100%' }} mx='auto'>
                <Container maxW='container.2xl'>
                    <Box>
                        <Flex justify='space-between' align='center' maxW='800px' mx='auto'>
                            <Box position='relative'>
                                <Text fontSize={{ base: 16, lg: '20px' }} fontWeight={500} color='#4B4B4B' position='absolute' w='130px' transform={{ base: 'translateX(-24%)', lg: 'translateX(-35%)' }} top={{ base: '-40px', lg: '-35px' }}>Få pristilbud</Text>
                                <Flex boxShadow='2px 4px 10px rgba(0, 0, 0, 0.15)' background='#58F266' height='38px' width='38px' borderRadius='100px' justify='center' align='center'>
                                    <Box background={'#ffffff' || '#D9D9D9'} height='14px' width='14px' borderRadius='100px'></Box>
                                </Flex>
                            </Box>
                            <Box borderTop='1px dashed' borderColor={step >= 2 ? '#58F266' : '#3976C8'} width='100%'></Box>
                            <Box position='relative'>
                                <Text fontSize={{ base: 16, lg: '20px' }} fontWeight={500} color='#4B4B4B' position='absolute' textAlign='center' w={{ lg: '180px' }} transform={{ base: 'translateX(-28%)', lg: 'translateX(-37%)' }} top={{ base: '-55px', lg: '-35px' }}>Fullfør forespørsel</Text>
                                <Flex boxShadow='2px 4px 10px rgba(0, 0, 0, 0.15)' background={step >= 2 ? '#58F266' : '#FFFFFF'} height='38px' width='38px' borderRadius='100px' justify='center' align='center'>
                                    <Box background={step >= 2 ? '#ffffff' : '#D9D9D9'} height='14px' width='14px' borderRadius='100px'></Box>
                                </Flex>
                            </Box>
                        </Flex>
                    </Box>
                </Container>
            </Box>
            <Box pt={10} pb={16}>
                <Container maxW='container.2xl'>
                    <PristilbudForm workshopData={workshops} servicesData={services} increaseStep={increaseStep} decreaseStep={decreaseStep} step={step}></PristilbudForm>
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