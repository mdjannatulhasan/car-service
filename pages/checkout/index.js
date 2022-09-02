import { Box, Container, Flex, Grid, GridItem, Text, VStack } from '@chakra-ui/react';
import Head from 'next/head';
import Script from 'next/script';
import React from 'react';
import PrimaryButton from '../../components/atoms/PrimaryButton';
import SectionTitle from '../../components/atoms/SectionTitle';
import { Form } from '../../sections/Common/Form';
import FrontendFooter from '../../sections/Common/FrontendFooter';
import FrontendHeader from '../../sections/Common/FrontendHeader';
import * as yup from 'yup'
import OrderSummaryHeader from '../../components/atoms/OrderSummaryHeader';
import OrderSummaryBoxHeading from '../../components/atoms/OrderSummaryBoxHeading';

const index = () => {
    return (
        <>
            <Head>
                <link rel="shortcut icon" href='./../favicon.svg' />
                <title>Cart - Fixbil</title>
            </Head>
            <Script src='https://kit.fontawesome.com/5cbfd0d562.js' />
            <FrontendHeader />
            <Box as='section' bg='brand.200' py={16}>
                <Container maxW='container.xl' bg='white' px={{ base: 5, lg: 20 }} py={{ base: 8, lg: 12 }}>
                    <SectionTitle>Billing Address</SectionTitle>
                    <Grid templateColumns={{ lg: 'repeat(3,1fr)' }} mt={8} gap={10}>
                        <GridItem colSpan={{ lg: 2 }}>
                            <Form
                                api="/api/auth/login"
                                method="POST"
                                columns={2}
                                fields={{
                                    licensePlate: {
                                        colSpan: 2,
                                        label: "Skiltnummer på bilen",
                                        type: "text",
                                        validate: yup.string().email().required(),
                                    },
                                    firstName: {
                                        label: "First Name",
                                        type: "text",
                                        validate: yup.string().required(),
                                    },
                                    lastName: {
                                        label: "Last Name",
                                        type: "text",
                                        validate: yup.string().required(),
                                    },
                                    email: {
                                        colSpan: 2,
                                        label: "Email",
                                        type: "email",
                                        validate: yup.string().email().required(),
                                    },
                                    address: {
                                        colSpan: 2,
                                        label: "Address",
                                        type: "text",
                                        validate: yup.string().email().required(),
                                    },
                                    zip: {
                                        label: "Zip Code",
                                        type: "text",
                                        validate: yup.string().required(),
                                    },
                                    state: {
                                        label: "State",
                                        type: "text",
                                        validate: yup.string().required(),
                                    },
                                    paymentMethod: {
                                        label: "Payment Method",
                                        type: "radio",
                                        radioValues: [
                                            { value: '1', label: 'Credit Card' },
                                            { value: '2', label: 'Debit Card' },
                                            { value: '3', label: 'Paypal' },
                                        ],
                                    },
                                }}
                                success={{
                                    message: "Login successful!",
                                    redirect: "/dashboard",
                                }}
                                button={{
                                    text: "Send bestilling",
                                    loadingText: "Sending...",
                                }}
                            />
                        </GridItem>
                        <GridItem bg='linkText.400' p={8} color='white'>
                            <Flex justify='center' direction='column' height='100%'>
                                <OrderSummaryHeader mb={4}>Order Summery </OrderSummaryHeader>
                                <Box opacity={.8}>
                                    <OrderSummaryBoxHeading>Services Choose:</OrderSummaryBoxHeading>
                                    <VStack align='flex-start' spacing={2} mt={2} mb={4} pl={6} fontWeight={500}>
                                        <Text>1. BRILE water filter carafe</Text>
                                        <Text>2. BRILE water filter carafe</Text>
                                    </VStack>
                                    <Box mt={2} mb={5}>
                                        <OrderSummaryBoxHeading>Workshop:</OrderSummaryBoxHeading> <Text ml={6} fontWeight={500}>Fixbil Damsgaard karosseri</Text>
                                    </Box>
                                </Box>

                                <PrimaryButton>Modify Order</PrimaryButton>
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