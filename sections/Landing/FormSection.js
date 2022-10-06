import { Box, Container, Flex, Grid, GridItem, Image, Input, Text, VStack } from '@chakra-ui/react';
import React from 'react';
import PrimaryButton from '../../components/atoms/PrimaryButton';
import SectionTitle from '../../components/atoms/SectionTitle';
import loan from './../../images/loan.png'
import { Image as NextImage } from 'next/image';
const FormSection = ({ pt, pb }) => {
    return (
        <Box as='section' pt={pt || 16} pb={pb || 16}>
            <Container maxW='container.xl'>
                <Box maxW='1200px' mx='auto' width='95%' position='relative' _after={{ content: '""', bg: '#333641', width: '105%', height: '84%', position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', zIndex: 0 }}>
                    <Flex align='center' direction={{ base: 'column', lg: 'row' }} justify='space-between' bg='white' backgroundSize='auto 100%' position='relative' zIndex={2} p={{ base: 10, lg: 0 }} gap={{ base: 5, lg: 0 }} boxShadow='0 4px 46px 6px rgba(0,0,0,.1)'>
                        <Box p={{ lg: 20 }}>
                            <SectionTitle>Meld deg inn i vår kundeklubb,</SectionTitle>
                            <Text mt={5} fontWeight={700}>Please do not hesitate</Text>
                            <Grid templateColumns={{ lg: 'repeat(2,1fr)' }} gap={5} mt={8}>
                                <GridItem>
                                    <Input type='text' placeholder='Email'></Input>
                                </GridItem>
                                <GridItem>
                                    <Input type='password' placeholder='Password'></Input>
                                </GridItem>
                            </Grid>
                            <Box mt={9}><PrimaryButton>Send</PrimaryButton></Box>
                        </Box>
                        <Box>
                            <Image as={NextImage} src={loan.src} alt='Loan' height='370px'></Image>
                        </Box>
                    </Flex>
                </Box>
            </Container>
        </Box>
    );
};

export default FormSection;