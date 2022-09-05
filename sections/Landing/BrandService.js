import { Box, Container, Grid, GridItem, Image, Text } from '@chakra-ui/react';
import React from 'react';
import CheckIconBullet from '../../components/atoms/CheckIconBullet';
import PrimaryButton from '../../components/atoms/PrimaryButton';
import SectionTitle from '../../components/atoms/SectionTitle';
import brandService from '../../images/brandService.png'

const BrandService = () => {
    return (
        <Box as='section' bg='#f7f7f7' py={16}>
            <Container maxW='container.2xl'>
                <Grid templateColumns={{ lg: 'repeat(5,1fr)' }} gap={10}>
                    <GridItem colSpan={{ lg: 2 }}>
                        <Image alt='' src={brandService?.src}></Image>
                    </GridItem>
                    <GridItem colSpan={{ lg: 3 }}>
                        <SectionTitle color='#4B4B4B'>
                            Service på alle bilmerker
                        </SectionTitle>
                        <Text color='#4B4B4B' fontWeight={300} mt={5}>
                            Frittstående verksteder som Fixbil gir deg valget mellom bilprodusentens originaldeler og identiske deler som har minst samme kvalitet til lavere pris. Dersom du fremdeles har gjeldende nybilgaranti, så ivaretas denne når Fixbil foretar service eller reparasjoner på din bil.
                        </Text>
                        <Grid templateColumns={{ base: 'repeat(2,1fr)' }} mt={8} gap={6} maxW='500px' mb={10}>
                            <GridItem><CheckIconBullet text='Alle bilmerker' /></GridItem>
                            <GridItem><CheckIconBullet text='Utsett faktura' /></GridItem>
                            <GridItem><CheckIconBullet text='El-bil sertifisert' /></GridItem>
                            <GridItem><CheckIconBullet text='11 Verksteder' /></GridItem>
                            <GridItem><CheckIconBullet text='Tesla approved' /></GridItem>
                            <GridItem><CheckIconBullet text='Fixbil Konto' /></GridItem>
                        </Grid>
                        <PrimaryButton>Bestill Time</PrimaryButton>
                    </GridItem>
                </Grid>
            </Container>
        </Box>
    );
};

export default BrandService;