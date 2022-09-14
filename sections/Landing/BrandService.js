import { Box, Container, Grid, GridItem, Image, Text } from '@chakra-ui/react';
import React from 'react';
import CheckIconBullet from '../../components/atoms/CheckIconBullet';
import PrimaryButton from '../../components/atoms/PrimaryButton';
import SectionText300 from '../../components/atoms/SectionText300';
import SectionTitle from '../../components/atoms/SectionTitle';
import ImagwWithOrangeShape from '../../components/molecules/LandingPage/ImagwWithOrangeShape';
import brandService from '../../images/fixbil_baby_ny.jpg'

const BrandService = () => {
    return (
        <Box as='section' pt={16} pb={8}>
            <Container maxW='container.2xl' bg='#f7f7f7' py={12} borderRadius={8} px={8}>
                <Grid templateColumns={{ lg: 'repeat(5,1fr)' }} gap={10} alignItems='center'>
                    <GridItem colSpan={{ lg: 2 }} height='100%'  pb={8}>
                        <ImagwWithOrangeShape imageSec={brandService} />
                    </GridItem>
                    <GridItem colSpan={{ lg: 3 }}>
                        <SectionTitle color='#4B4B4B'>
                            Service på alle bilmerker
                        </SectionTitle>
                        <SectionText300>
                            Frittstående verksteder som Fixbil gir deg valget mellom bilprodusentens originaldeler og identiske deler som har minst samme kvalitet til lavere pris. Dersom du fremdeles har gjeldende nybilgaranti, så ivaretas denne når Fixbil foretar service eller reparasjoner på din bil.
                        </SectionText300>
                        <Grid templateColumns={{ base: 'repeat(1,1fr)', sm: 'repeat(2,1fr)' }} mt={8} gap={6} maxW='500px' mb={10}>
                            <GridItem><CheckIconBullet text='Alle bilmerker' /></GridItem>
                            <GridItem><CheckIconBullet text='Utsett faktura' /></GridItem>
                            <GridItem><CheckIconBullet text='El-bil sertifisert' /></GridItem>
                            <GridItem><CheckIconBullet text='11 Verksteder' /></GridItem>
                            <GridItem><CheckIconBullet text='Tesla approved' /></GridItem>
                            <GridItem><CheckIconBullet text='Fixbil Konto' /></GridItem>
                        </Grid>
                        <PrimaryButton url='/bestill-time'>Bestill Time</PrimaryButton>
                    </GridItem>
                </Grid>
            </Container>
        </Box>
    );
};

export default BrandService;