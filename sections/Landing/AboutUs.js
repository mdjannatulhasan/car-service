import { Box, Container, Flex, Grid, GridItem, Image, Text } from '@chakra-ui/react';
import React from 'react';
import SectionSubTitle from '../../components/atoms/SectionSubTitle';
import SectionTitle from '../../components/atoms/SectionTitle';
import CounterTitle from '../../components/molecules/LandingPage/CounterTitle';
import rect1 from './../../images/Rectangle 2718.png'
import rect2 from './../../images/Rectangle 2719.png'
import rect3 from './../../images/Rectangle 2720.png'
import rect4 from './../../images/Rectangle 2721.png'

// #515056
const AboutUs = () => {
    return (
        <Box as='section' bg='#000' color='#ffffffc4'>
            <Container maxW='container.2xl' py={16} >
                <Box textAlign='center'>
                    <Text color='#A6A3A3' fontSize={{ lg: 20 }}>Hvem er Fixbil</Text>
                    <SectionTitle baseFont={28}>En trygghet for deg og din bil</SectionTitle>
                    <SectionSubTitle color='#ffffffc4' fontSize='30px' mt={3} fontWeight='400'>Vestlandets største verkstedskjede</SectionSubTitle>
                    <Flex justify='space-between' flexWrap='wrap' gap={8} mt={8}>
                        <CounterTitle number='10' normalText='Års' boldText='Drift'></CounterTitle>
                        <CounterTitle number='32' normalText='Lokale' boldText='Verksteder'></CounterTitle>
                        <CounterTitle number='4k' normalText='Faglærte' boldText='medarbeidere'></CounterTitle>
                    </Flex>
                </Box>
            </Container>
            <Grid templateColumns='repeat(4,1fr)'>
                <GridItem>
                    <Image alt='' src={rect1?.src} w='100%'></Image>
                </GridItem>
                <GridItem>
                    <Image alt='' src={rect2?.src} w='100%'></Image>
                </GridItem>
                <GridItem>
                    <Image alt='' src={rect3?.src} w='100%'></Image>
                </GridItem>
                <GridItem>
                    <Image alt='' src={rect4?.src} w='100%'></Image>
                </GridItem>
            </Grid>
        </Box>
    );
};

export default AboutUs;