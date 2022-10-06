import { Box, Container, Flex, Grid, GridItem, Image, Text } from '@chakra-ui/react';
import React from 'react';
import SectionSubTitle from '../../components/atoms/SectionSubTitle';
import SectionTitle from '../../components/atoms/SectionTitle';
import CounterTitle from '../../components/molecules/LandingPage/CounterTitle';
import rect1 from './../../images/IMG-7114.jpg'
import rect2 from './../../images/IMG-7118.jpg'
import rect3 from './../../images/IMG-7122.jpg'
import rect4 from './../../images/IMG-7126.jpg'
import { Image as NextImage } from 'next/image';

// #515056
const AboutUsV = () => {
    return (
        <Box as='section' bg='#000' color='#ffffffc4'>
            <Container maxW='container.2xl' py={16} >
                <Box textAlign='center'>
                    <Text color='#A6A3A3' fontSize={{ lg: 20 }}>Fixbil</Text>
                    <SectionTitle baseFont={28}>En trygghet for deg og din bil</SectionTitle>
                </Box>
            </Container>
            <Grid templateColumns='repeat(4,1fr)'>
                <GridItem>
                    <Image as={NextImage} alt='' src={rect1?.src} w='100%'></Image>
                </GridItem>
                <GridItem>
                    <Image as={NextImage} alt='' src={rect2?.src} w='100%'></Image>
                </GridItem>
                <GridItem>
                    <Image as={NextImage} alt='' src={rect3?.src} w='100%'></Image>
                </GridItem>
                <GridItem>
                    <Image as={NextImage} alt='' src={rect4?.src} w='100%'></Image>
                </GridItem>
            </Grid>
        </Box>
    );
};

export default AboutUsV;