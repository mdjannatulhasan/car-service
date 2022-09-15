import { Box, Container, Flex, Grid, GridItem, HStack, Image, Input, Text, VStack } from '@chakra-ui/react';
import React from 'react';
import FooterColumnTitle from '../../components/atoms/FooterColumnTitle';
import FooterLink from '../../components/atoms/FooterLink';
import PrimaryButton from '../../components/atoms/PrimaryButton';
import GetServices from '../../hooks/GetServices';
import GetWorkshops from '../../hooks/GetWorkshops';
import fixDark from './../../images/logo-dark.png'
import automester from './../../images/logo-auto.png'
import * as yup from 'yup'
import { Form } from './Form';

const FrontendFooter = () => {
    const { servicesData } = GetServices();
    const { workshopData } = GetWorkshops();
    return (
        <Box as='footer' bg='#000000' pt={16}>
            <Container maxW='container.xl'>
                <Grid templateColumns={{ lg: 'repeat(3, 1fr)' }} gap={10}>
                    <GridItem colSpan={{ md: '' }} order={{ base: 1 }}>
                        <HStack flexDir={{ base: 'column', lg: 'row' }} gap={3} align={{ base: 'flex-start', lg: 'center' }} justify={{ base: 'center', lg: 'flex-start' }}>
                            <Image alt='' src={fixDark?.src} maxW='150px'></Image>
                            <Image alt='' src={automester?.src} maxW='150px'></Image>
                        </HStack>
                        <Text color='#dbdbdb' my={7}>Fixbil tilbyr verkstedstjenester til konkurransedyktige priser. Våre bilverksteder i Bergen og omegn utfører reparasjoner og service på alle bilmerker. Om du fremdeles har nybilgaranti på bilen din, så blir den ivaretatt hos oss.</Text>
                        {/* <Form
                            api="/api/auth/login"
                            method="POST"
                            columns={1}
                            color='#ffffff'
                            plColor='#ffffff60'
                            fields={{
                                email: {
                                    colSpan: 1,
                                    placeholder: "Email",
                                    type: "email",
                                    validate: yup.string().email().required(),
                                },
                            }}
                            success={{
                                message: "Login successful!",
                                redirect: "/dashboard",
                            }}
                            button={{
                                text: "SUBSCRIBE",
                                loadingText: "Sending...",
                            }}
                        /> */}
                    </GridItem>
                    <GridItem order={{ base: 2, lg: 1 }}>
                        <VStack spacing={7} align={{ lg: 'flex-start' }}>
                            <FooterColumnTitle>Tjenester</FooterColumnTitle>
                            <Grid templateColumns={{ lg: 'repeat(2,1fr)' }} gap={2}>
                                {servicesData?.data.map(service => <GridItem key={service?.id}><FooterLink url={`/tjenester/${service?.slug}`}>{service?.name}</FooterLink></GridItem>)}
                            </Grid>
                        </VStack>
                    </GridItem>
                    <GridItem order={{ base: 3, lg: 2 }}>
                        <VStack spacing={7} align={{ lg: 'flex-start' }}>
                            <FooterColumnTitle>Verksteder</FooterColumnTitle>
                            <Grid templateColumns={{ lg: 'repeat(2,1fr)' }} gap={2}>
                                {workshopData?.data.map(service => <GridItem key={service?.id}><FooterLink url={`/verksteder/${service?.slug}`}>{service?.name}</FooterLink></GridItem>)}
                            </Grid>
                        </VStack>
                    </GridItem>
                </Grid>
            </Container>
            <Container maxW='container.2xl' textAlign={{ lg: 'center' }} pb={4} pt={9}>
                <Text fontSize={14} color='#dbdbdb'>2022 © Fixbil - Alle rettigheter forbeholdt.</Text>
            </Container>
        </Box>
    );
};

export default FrontendFooter;