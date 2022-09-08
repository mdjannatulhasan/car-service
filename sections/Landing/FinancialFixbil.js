import { Box, Container, Grid, GridItem, Image, Text } from '@chakra-ui/react';
import React from 'react';
import PrimaryButton from '../../components/atoms/PrimaryButton';
import SectionTitle from '../../components/atoms/SectionTitle';
import { Form } from '../Common/Form';
import * as yup from 'yup'

const FinancialFixbil = ({ mt }) => {
    return (
        <Box as='section' py={16} mt={mt}>
            <Container maxW='container.2xl'>
                <Grid templateColumns={{ lg: 'repeat(2,1fr)' }} gap={6}>
                    <GridItem pb={20}>
                        <SectionTitle fontLg='42px' baseFont={32}>Søk om betalingsutsettelse
                            gjennom Fixbil finansiering
                            allerede i dag!</SectionTitle>
                        <Text fontSize={22} maxW='430px' mt={5} mb={14}>Del opp faktura i 3, 6, 9 eller 12 måneder.
                            Så svare med en gang!</Text>
                        <PrimaryButton bg='brand.btn'>Søk om finansiering</PrimaryButton>
                    </GridItem>
                    <GridItem>
                        <Box background={`linear-gradient(180deg, #FF9355 0%, #FF9F4E 61.78%)`} px={10} py={16} ml={8}>
                            <Form
                                color='white'
                                inputBg='rgba(255,255,255,04)'
                                columns={2}
                                fields={{
                                    fullName: {
                                        colSpan: 2,
                                        label: "Navn",
                                        placeholder: "Ditt Navn",
                                        type: "text",
                                        validate: yup.string().required(),
                                    },
                                    email: {
                                        label: "Mail",
                                        placeholder: "Mail",
                                        type: "email",
                                        validate: yup.string().email().required(),
                                    },
                                    telefon: {
                                        label: "Telefon",
                                        placeholder: "Telefon",
                                        type: "tel",
                                        validate: yup.string().required(),
                                    },
                                    address: {
                                        colSpan: 2,
                                        label: "Address",
                                        type: "textarea",
                                        placeholder: 'Enter Your Message',
                                    },
                                }}
                                button={{
                                    text: "Send",
                                    loadingText: "Sending...",
                                    bg: 'btn.secondary'
                                }}
                            />
                        </Box>
                    </GridItem>
                </Grid>
            </Container>
        </Box>
    );
};

export default FinancialFixbil;