import { Box, Container, Grid, GridItem, Image } from '@chakra-ui/react';
import React from 'react';
import PrimaryButton from '../../components/atoms/PrimaryButton';
import SectionTitle from '../../components/atoms/SectionTitle';
import IconWithDescription from '../../components/molecules/LandingPage/IconWithDescription';
import IconWithTitle from '../../components/molecules/LandingPage/IconWithTitle';
import car from './../../images/car.svg'
import carImg from './../../images/carImage.png'
import service from './../../images/Service History.svg'
import { Image as NextImage } from 'next/image';

const OrderService = () => {
    return (
        <Box as='section' bg='#F7F7F7' py={16}>
            <Container maxW='container.2xl'>
                <Grid templateColumns={{ lg: 'repeat(2,1fr)' }} color='white' gap={5} position='relative'>
                    <GridItem bg='linear-gradient(180deg, #FF9355 0%, #FF9F4E 61.78%);' pt={10} pb={{ base: 20, lg: 10 }} px={8} borderRadius='10px'>
                        <SectionTitle fontLg='36px' textAlign='center'>Bestill online</SectionTitle>
                        <Box mt={10} mb={20}>
                            <IconWithDescription imageNew={car} number='01' title='Bestill Time' desc='Bestill time og velg hvilken service du trenger.Du vil så motta en mail med bekreftelse på timen.' connector={true} />

                            <IconWithDescription imageNew={car} number='02' title='Lever bilen' desc='Lever bilen til din avtalte verksted. Du kan selv velge og vente til den er klar eller kommme tilbake.' connector={true} />
                            <IconWithDescription imageNew={car} number='03' title='Bilen er ferdig' desc='Du vil motta en sms fra oss så snart bilen er ferdig. Bruk gjerne Fixbil finansiering for raskere utlevering.' />
                        </Box>

                        <Box textAlign='center'>
                            <PrimaryButton bg='btn.secondary'>Søk om finansiering</PrimaryButton>
                        </Box>
                    </GridItem>
                    <GridItem bg='linear-gradient(163.52deg, #515056 11.42%, #38373C 67.85%);' pb={10} pt={{ base: 20, lg: 10 }} px={14} borderRadius='10px'>
                        <SectionTitle fontLg='36px' textAlign='center'>Våre tjenester</SectionTitle>
                        <Grid templateColumns={{ sm: 'repeat(2,1fr)' }} rowGap={8} mt={10} mb={16}>
                            <IconWithTitle title='Engine Repair ' imageNew={service}></IconWithTitle>
                            <IconWithTitle title='Engine Repair ' imageNew={service}></IconWithTitle>
                            <IconWithTitle title='Engine Repair ' imageNew={service}></IconWithTitle>
                            <IconWithTitle title='Engine Repair ' imageNew={service}></IconWithTitle>
                            <IconWithTitle title='Engine Repair ' imageNew={service}></IconWithTitle>
                            <IconWithTitle title='Engine Repair ' imageNew={service}></IconWithTitle>
                        </Grid>
                        <Box textAlign='center'><PrimaryButton>Flere tjenester</PrimaryButton></Box>
                    </GridItem>
                    <Box position='absolute' left='50%' top={{ base: '520px', lg: '50%' }} transform={{ base: 'translateX(-50%)', lg: 'translate(-50%,-50%)' }}>
                        <Image as={NextImage} src={carImg.src} transform={{ base: 'rotate(90deg)', lg: 'rotate(0deg)' }} alt=''></Image>
                    </Box>
                </Grid>

            </Container>
        </Box>
    );
};

export default OrderService;