import { Box, Container, Grid, GridItem, Image, Text, VStack } from '@chakra-ui/react';
import React from 'react';
import CheckIconBullet from '../../components/atoms/CheckIconBullet';
import PrimaryButton from '../../components/atoms/PrimaryButton';
import SectionTitle from '../../components/atoms/SectionTitle';
import fixbilFinance from './../../images/financeFix-2.png'
import { Image as NextImage } from 'next/image';

const FinancialFixbil = ({ pb, pt }) => {
    return (
        <Box as='section' pt={pt || 0} pb={pb || 8}>
            <Container maxW='container.2xl' background={`linear-gradient(180deg, #FF9355 0%, #FF9F4E 61.78%)`} pt={12} pl={8} borderRadius={8}>
                <Grid templateColumns={{ lg: 'repeat(2,1fr)' }} background={{ lg: `url(${fixbilFinance.src})` }} backgroundRepeat={{ lg: 'no-repeat' }} backgroundSize={{ lg: 'contain' }} backgroundPosition={{ lg: 'bottom right' }}>
                    <GridItem pb={20}>
                        <SectionTitle fontLg='42px' baseFont={32} color='white'>Søk om betalingsutsettelse
                            gjennom Fixbil finansiering
                            allerede i dag!</SectionTitle>
                        <Text fontSize={22} color='white' maxW='430px' mt={5} mb={14} fontWeight={300}>Del opp faktura i 3, 6, 9 eller 12 måneder.
                            Få svar med en gang</Text>
                        <PrimaryButton bg='btn.secondary' url='https://apponline.resurs.com/form/no8350'>Søk om finansiering</PrimaryButton>
                    </GridItem>
                    <GridItem position='relative'>
                        <Image as={NextImage} display={{ lg: 'none' }} src={fixbilFinance.src} alt=''></Image>
                        <Box bg='white' p={{ base: 3, lg: 4 }} position='absolute' top='50%' boxShadow='0px 10px 12px -3px rgba(0, 0, 0, 0.1), 0px 4px 6px -2px rgba(0, 0, 0, 0.05)' borderRadius={10} maxW={{ base: '250px', lg: '260px' }} left={{ lg: '-60px' }}>
                            <VStack spacing={2} alignItems='flex-start'>
                                <CheckIconBullet fontSizeSm={14} fontSize={16} text='Utsette uten gebyr' />
                                <CheckIconBullet fontSizeSm={14} fontSize={16} text='Betal tilbake alt på en gang eller del opp faktura' />
                                <CheckIconBullet fontSizeSm={14} fontSize={16} text='Del opp uten renter' />
                                <CheckIconBullet fontSizeSm={14} fontSize={16} text='Få svar umiddelbart' />
                            </VStack>
                        </Box>
                    </GridItem>
                </Grid>
            </Container>
        </Box>
    );
};

export default FinancialFixbil;