import { Box, Container, Grid, GridItem, Image, Text } from '@chakra-ui/react';
import React from 'react';
import PrimaryButton from '../../components/atoms/PrimaryButton';
import SectionTitle from '../../components/atoms/SectionTitle';
import fixbilFinance from './../../images/FixbilFinance.png'

const FinancialFixbil = () => {
    return (
        <Box as='section' pt={16}>
            <Container maxW='container.2xl' background={`linear-gradient(180deg, #FF9355 0%, #FF9F4E 61.78%)`} py={12} px={8} borderRadius={8}>
                <Grid templateColumns={{ lg: 'repeat(2,1fr)' }} background={{ lg: `url(${fixbilFinance.src})` }} backgroundRepeat={{ lg: 'no-repeat' }} backgroundSize={{ lg: 'contain' }} backgroundPosition={{ lg: 'bottom right' }}>
                    <GridItem pb={20}>
                        <SectionTitle fontLg='42px' baseFont={32} color='white'>Søk om betalingsutsettelse
                            gjennom Fixbil finansiering
                            allerede i dag!</SectionTitle>
                        <Text fontSize={22} color='white' maxW='430px' mt={5} mb={14} fontWeight={300}>Del opp faktura i 3, 6, 9 eller 12 måneder.
                            Så svare med en gang!</Text>
                        <PrimaryButton bg='btn.secondary'>Søk om finansiering</PrimaryButton>
                    </GridItem>
                    <GridItem>
                        <Image display={{ lg: 'none' }} src={fixbilFinance.src} alt=''></Image>
                    </GridItem>
                </Grid>
            </Container>
        </Box>
    );
};

export default FinancialFixbil;