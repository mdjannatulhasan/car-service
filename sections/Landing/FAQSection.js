import { Accordion, Box, Container } from '@chakra-ui/react';
import React from 'react';
import SectionTitle from '../../components/atoms/SectionTitle';
import FAQSingleItem from '../../components/molecules/LandingPage/FAQSingleItem';

const FAQSection = () => {
    return (
        <Box py={10}>
            <Container maxW='container.xl'>
                <SectionTitle textAlign='center'>Ofte spurte spørsmål</SectionTitle>
                <Accordion allowMultiple mt={9}>
                    <FAQSingleItem
                        query='Hvilken bilmerker kan man få reparert hos dere?'
                        answer='Hos oss på Fixbil så kan du få reparert alle typer bilmerker, uansett alder og modell. Vår avdeling Fixbil Damsgård Karosseri er også Tesla Approved – verksted.'
                    />
                    <FAQSingleItem
                        query='Kan dere ta service på min el-bil?'
                        answer='Ja, alle våre verksteder er godkjent for el-biler. Vi kan utføre arbeid på alle typer el-biler.'
                    />
                    <FAQSingleItem
                        query='Beholder jeg min orginalgaranti om jeg bruker Fixbil?'
                        answer='Ja, fritt verkstedsvalg betyr at du har full garanti -og reklamasjonsrett. Det har derfor ikke noe betydning om du bruker et merkeverksted eller et frittstående verksted.'
                    />
                    <FAQSingleItem
                        query='Når må man skifte til vinterdekk?'
                        answer='I Perioden mellom 15. november og 31. mars er det påbudt med vinterdekk på kjøretøyer over 3500 kilo tillatt totalvekt.'
                    />
                </Accordion>
            </Container>
        </Box>
    );
};

export default FAQSection;