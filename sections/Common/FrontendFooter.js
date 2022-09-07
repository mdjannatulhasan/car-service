import { Box, Container, Flex, Grid, GridItem, HStack, Image, Input, Text, VStack } from '@chakra-ui/react';
import React from 'react';
import FooterColumnTitle from '../../components/atoms/FooterColumnTitle';
import FooterLink from '../../components/atoms/FooterLink';
import PrimaryButton from '../../components/atoms/PrimaryButton';
import GetServices from '../../hooks/GetServices';
import GetWorkshops from '../../hooks/GetWorkshops';
import fixDark from './../../images/logo-dark.png'
import automester from './../../images/logo-auto.png'

const FrontendFooter = () => {
    const { servicesData } = GetServices();
    const { workshopData } = GetWorkshops();
    return (
        <Box as='footer' bg='linear-gradient(163.52deg, #515056 11.42%, #38373C 67.85%);' pt={16}>
            <Container maxW='container.xl'>
                <Grid templateColumns={{ lg: 'repeat(3, 1fr)' }} gap={10}>
                    <GridItem order={{ base: 2, lg: 1 }}>
                        <VStack spacing={7} align={{ base: 'center', lg: 'flex-start' }}>
                            <FooterColumnTitle>Tjenester</FooterColumnTitle>
                            <Grid templateColumns={{ lg: 'repeat(2,1fr)' }} gap={2}>
                                {servicesData?.data.map(service => <GridItem key={service?.id}><FooterLink>{service?.name}</FooterLink></GridItem>)}
                            </Grid>
                        </VStack>
                    </GridItem>
                    <GridItem order={{ base: 3, lg: 2 }}>
                        <VStack spacing={7} align={{ base: 'center', lg: 'flex-start' }}>
                            <FooterColumnTitle>Verksteder</FooterColumnTitle>
                            <Grid templateColumns={{ lg: 'repeat(2,1fr)' }} gap={2}>
                                {workshopData?.data.map(service => <GridItem key={service?.id}><FooterLink>{service?.name}</FooterLink></GridItem>)}
                            </Grid>
                        </VStack>
                    </GridItem>
                    <GridItem colSpan={{ md: '' }} order={{ base: 1, lg: 3 }}>
                        <VStack spacing={7} align={{ base: 'center', lg: 'flex-start' }}>
                            <FooterColumnTitle>Join for Newsletter</FooterColumnTitle>
                            <FooterColumnTitle color='orange.400'>News, Sales</FooterColumnTitle>
                            <Flex bg='#ffffff' align='center' borderRadius={6} width="100%">
                                <Input type='email' placeholder='Your Email' borderColor='transparent' />
                                <PrimaryButton>JOIN</PrimaryButton>
                            </Flex>
                        </VStack>
                        <HStack mt={8} spacing={5}>
                            <Image alt='' src={fixDark?.src} maxW='150px'></Image>
                            <Image alt='' src={automester?.src} maxW='150px'></Image>
                        </HStack>
                    </GridItem>
                </Grid>
            </Container>
            <Container maxW='container.2xl' textAlign='center' pb={4} pt={9}>
                <FooterLink fontSize={14}>2022 © Fixbil - Alle rettigheter forbeholdt.</FooterLink>
            </Container>
        </Box>
    );
};

export default FrontendFooter;