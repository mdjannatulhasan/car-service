import { Box, Container, Grid, GridItem, Image, Text } from '@chakra-ui/react';
import { m } from 'framer-motion';
import React from 'react';
import CheckIconBullet from '../../components/atoms/CheckIconBullet';
import PrimaryButton from '../../components/atoms/PrimaryButton';
import SectionText300 from '../../components/atoms/SectionText300';
import SectionTitle from '../../components/atoms/SectionTitle';
import ImagwWithOrangeShape from '../../components/molecules/LandingPage/ImagwWithOrangeShape';
import mail from '../../images/mail.jpeg'

const EUKontroll = ({ pt, pb, order }) => {
    return (
        <Box as='section' pt={pt || 0} pb={pb || 16}>
            <Container maxW='container.2xl' bg='#f7f7f7' py={12} borderRadius={8} px={8}>
                <Grid templateColumns={{ lg: 'repeat(5,1fr)' }} gap={10} alignItems='center'>
                    <GridItem colSpan={{ lg: 3 }} order={{ base: 2, lg: order || 1 }}>
                        <SectionTitle color='#4B4B4B'>
                            EU-Kontroll
                        </SectionTitle>
                        <SectionText300>
                            Ved EU-kontroll gir våre sertifiserte mekanikere en nøyaktig vurdering av bilens tilstand. Du kan alltid stole på at vi får jobben gjort til oppsatt tidspunkt og vi kan også gi et uforpliktende tilbud på utbedring av eventuelle feil eller mangler. <br />
                            Ta kontakt med en av våre hyggelige medarbeidere og bestill time i dag!
                        </SectionText300>
                        <Grid templateColumns={{ base: 'repeat(1,1fr)', sm: 'repeat(2,1fr)' }} mt={8} gap={6} maxW='500px' mb={10}>
                            <GridItem><CheckIconBullet text='Alle bilmerker' /></GridItem>
                            <GridItem><CheckIconBullet text='El-bil sertifisert' /></GridItem>
                        </Grid>
                        <PrimaryButton url='/bestill-time'>Bestill Time</PrimaryButton>
                    </GridItem>
                    <GridItem colSpan={{ lg: 2 }} height='100%' pb={6} order={{ base: 1, lg: 2 }}>
                        <ImagwWithOrangeShape imageSec={mail} />
                    </GridItem>
                </Grid>
            </Container>
        </Box>
    );
};

export default EUKontroll;