import { Box, Container, Flex, Grid, GridItem, HStack, Image, Input, Text, VStack } from '@chakra-ui/react';
import React from 'react';
import FooterColumnTitle from '../../components/atoms/FooterColumnTitle';
import FooterLink from '../../components/atoms/FooterLink';
import PrimaryButton from '../../components/atoms/PrimaryButton';
import useServices, { getServices } from '../../hooks/useServices';
import useWorkshops, { getWorkshops } from '../../hooks/useWorkshops';
import fixDark from './../../images/logo-dark.png'
import automester from './../../images/logo-auto.png'
import * as yup from 'yup'
import { Form } from './Form';
import { Image as NextImage } from 'next/image';
import Script from 'next/script';

export default function FrontendFooter({ services, workshops }) {
    return (
        <Box as='footer' bg='#000000' pt={16}>
            <Container maxW='container.xl'>
                <Grid templateColumns={{ lg: 'repeat(3, 1fr)' }} gap={10}>
                    <GridItem colSpan={{ md: '' }} order={{ base: 1 }}>
                        <HStack flexDir={{ base: 'column', lg: 'row' }} gap={3} align={{ base: 'flex-start', lg: 'center' }} justify={{ base: 'center', lg: 'flex-start' }}>
                            <Image as={NextImage} alt='' src={fixDark?.src} maxW='150px'></Image>
                            <Image as={NextImage} alt='' src={automester?.src} maxW='150px'></Image>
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
                                {services?.map(service => <GridItem key={service?.id}><FooterLink url={`/tjenester/${service?.slug}`}>{service?.name}</FooterLink></GridItem>)}
                            </Grid>
                        </VStack>
                    </GridItem>
                    <GridItem order={{ base: 3, lg: 2 }}>
                        <VStack spacing={7} align={{ lg: 'flex-start' }}>
                            <FooterColumnTitle>Verksteder</FooterColumnTitle>
                            <Grid templateColumns={{ lg: 'repeat(2,1fr)' }} gap={2}>
                                {workshops?.map(service => <GridItem key={service?.id}><FooterLink url={`/verksteder/${service?.slug}`}>{service?.name}</FooterLink></GridItem>)}
                            </Grid>
                        </VStack>
                    </GridItem>
                </Grid>
            </Container>
            <Container maxW='container.2xl' textAlign={{ lg: 'center' }} pb={4} pt={9}>
                <Text fontSize={14} color='#dbdbdb'>2022 © Fixbil - Alle rettigheter forbeholdt.</Text>
            </Container>
            <Script strategy="lazyOnload" src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS}`} />

            <Script strategy="lazyOnload" id='analyticsForGoogle'>
                {`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', '${process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS}', {
        page_path: window.location.pathname,
        });
    `}
            </Script>
        </Box>
    );
};
