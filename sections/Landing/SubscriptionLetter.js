import { Box, Container, Grid, GridItem, Image, Text } from '@chakra-ui/react';
import React from 'react';
import SectionTitle from '../../components/atoms/SectionTitle';
import TextPrimary from '../../components/atoms/TextPrimary';
import joinus from '../../images/joinus.png'
import { Form } from '../Common/Form';
import * as yup from 'yup'
import { Image as NextImage } from 'next/image';

const SubscriptionLetter = () => {
    return (
        <Box as='section' bg='#F7F7F7' pt={16}>
            <Container maxW='container.2xl'>
                <Grid templateColumns={{ lg: 'repeat(2,1fr)' }} gap={16} alignItems='center'>
                    <GridItem>
                        <SectionTitle>Join our <TextPrimary>customer club</TextPrimary></SectionTitle>
                        <Text mt={3} fontSize={18} fontWeight={300} pb={10}>We regularly give out gift vouchers, prizes and competitions</Text>
                        <Image as={NextImage} alt='' src={joinus?.src}></Image>
                    </GridItem>
                    <GridItem pb={16}>
                        <Box boxShadow='0px 10px 12px rgba(0, 0, 0, 0.1), 0px 4px 6px rgba(0, 0, 0, 0.05)' p={9}>
                            <Text fontSize={28} fontWeight={600} color='#4B4B4B' maxW='340px' mb={8}>
                                Subscribe to us for the latest news
                            </Text>
                            <Form
                                api="/api/auth/login"
                                method="POST"
                                columns={1}
                                fields={{
                                    email: {
                                        colSpan: 1,
                                        label: "Email",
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
                            />
                        </Box>
                    </GridItem>
                </Grid>
            </Container>
        </Box>
    );
};

export default SubscriptionLetter;