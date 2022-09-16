import { Box, Container, Flex, Grid, GridItem, Image, Text } from '@chakra-ui/react';
import { m } from 'framer-motion';
import React from 'react';
import CheckIconBullet from '../../components/atoms/CheckIconBullet';
import PrimaryButton from '../../components/atoms/PrimaryButton';
import SectionText300 from '../../components/atoms/SectionText300';
import SectionTitle from '../../components/atoms/SectionTitle';
import CounterTitle from '../../components/molecules/LandingPage/CounterTitle';
import ImagwWithOrangeShape from '../../components/molecules/LandingPage/ImagwWithOrangeShape';
import mail from '../../images/mail.jpeg'

const NewAboutUs = ({ pb }) => {
    return (
        <Box as='section' pt={8} pb={pb || 8}>
            <Container maxW='container.2xl' bg='#f7f7f7' py={12} borderRadius={8} px={8}>
                <Grid templateColumns={{ lg: 'repeat(5,1fr)' }} gap={10} alignItems='center'>
                    <GridItem colSpan={{ lg: 3 }} order={{ base: 2, lg: 1 }}>
                        <SectionTitle baseFont={28}>En trygghet for deg <br /> og din bil</SectionTitle>
                        <SectionText300>
                            Ved EU-kontroll gir våre sertifiserte mekanikere en nøyaktig vurdering av bilens tilstand. Du kan alltid stole på at vi får jobben gjort til oppsatt tidspunkt og vi kan også gi et uforpliktende tilbud på utbedring av eventuelle feil eller mangler. <br />
                            Ta kontakt med en av våre hyggelige medarbeidere og bestill time i dag!
                        </SectionText300>
                        <Flex justify='space-between' flexWrap={{ base: 'wrap', lg: 'nowrap' }} gap={5} my={8}>
                            <CounterTitle number='30+' normalText='Års' boldText='Drift'></CounterTitle>
                            <CounterTitle number='11' normalText='Lokale' boldText='Verksteder'></CounterTitle>
                            <CounterTitle number='75+' normalText='Faglærte' boldText='medarbeidere'></CounterTitle>
                        </Flex>
                        <PrimaryButton url='/bestill-time'>Bestill Time</PrimaryButton>
                    </GridItem>
                    <GridItem colSpan={{ lg: 2 }} height='100%' maxW={{ base: '', lg: 'auto' }} pb={6} order={{ base: 1, lg: 2 }}>
                        <ImagwWithOrangeShape imageSec={mail} />
                    </GridItem>
                </Grid>
            </Container>
        </Box>
    );
};

export default NewAboutUs;