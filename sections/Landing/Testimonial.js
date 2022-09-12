import { Box, Container, Grid, GridItem, Text } from '@chakra-ui/react';
import React from 'react';
import SectionTitle from '../../components/atoms/SectionTitle';
import TextPrimary from '../../components/atoms/TextPrimary';
import TestimonialColumn from '../../components/molecules/LandingPage/TestimonialColumn';
import image1 from './../../images/ProfileImg.png'
const Testimonial = () => {
    return (
        <Box as='section' py={16}>
            <Container maxW='container.2xl'>
                <SectionTitle textAlign='center'>Fornøyde <TextPrimary>kunder</TextPrimary></SectionTitle>
                <Grid templateColumns={{ sm: 'repeat(2,1fr)', lg: 'repeat(4,1fr)' }} gap={5} mt={8}>
                    <TestimonialColumn
                        mb={5}
                        name='Håkon Mjøs'
                        profileImage='https://lh3.googleusercontent.com/a/AItbvmmMzVRuSflPuZxz-EF19SsyjdwsVoKsOH22O6wA=s40-c-c0x00000000-cc-rp-mo-br100'
                        review='“Veldig fornøyd! Flinke folk og alt som avtalt 🙌”'
                        name2='Joakim Birkeland'
                        profileImage2='https://lh3.googleusercontent.com/a-/AFdZucrpXFDi2E9ydVZOScS5Vo_svZ1PsisK8DkMT3sOVg=s40-c-c0x00000000-cc-rp-mo-br100'
                        review2='“Veldig god service, dyktige mekanikere, og meget hyggelig kundemottak.”'
                    />
                    <TestimonialColumn
                        mt={7}
                        mb={5}
                        name='Trude Vatne'
                        profileImage={image1}
                        review='“Veldig hyggelige, hjelpsomme, effektive og dyktige ansatte. Anbefales👍”'
                        name2='Geir Arne Giseth'
                        profileImage2={image1}
                        review2='“Fornøyd med jobben, utført ihht avtalt tid og pris. Forsøkte ikke å selge inn annet unødvendig arbeid selv om de påpekte ting som kunne vurderes på sikt.”'
                    />
                    <TestimonialColumn
                        mb={5}
                        name='Tine-I. D. Andersen'
                        profileImage={image1}
                        review='“De ansatte har et hjerte av gull og har gitt service langt ut over det en kan forvente, gang på gang! Tusen takk! 💛”'

                        name2='Bengt Hammer'
                        profileImage2={image1}
                        review2='“God service og positivt personell.”'
                    />
                    <TestimonialColumn
                        mt={7}
                        mb={5}
                        name='Ole Bjørn Rekdal'
                        profileImage={image1}
                        review='“Fantastisk service gjennom flere år! Anbefales på det sterkeste.”'
                        name2='Asle Toftum'
                        profileImage2={image1}
                        review2='“Hyggelige folk med stor kunnskap.”'
                    />
                </Grid>
            </Container>
        </Box>
    );
};

export default Testimonial;