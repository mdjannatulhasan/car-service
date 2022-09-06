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
                        name='Erik Madsen'
                        profileImage={image1}
                        review='“leave the work to a professional dealer and expect a higher selling price than if you sell privately and good service price than if you sell privately and good service”'
                        name2='Erik Madsen'
                        profileImage2={image1}
                        review2='“leave the work to a professional dealer and expect a higher selling price than if you sell privately and good service price than if you sell privately and good service”'
                    />
                    <TestimonialColumn
                        mt={7}
                        mb={5}
                        name='Erik Madsen'
                        profileImage={image1}
                        review='“leave the work to a professional dealer and expect a higher selling price than if you sell privately and good service price than if you sell privately and good service”'
                        name2='Erik Madsen'
                        profileImage2={image1}
                        review2='“leave the work to a professional dealer and expect a higher selling price than if you sell privately and good service price than if you sell privately and good service”'
                    />
                    <TestimonialColumn
                        mb={5}
                        name='Erik Madsen'
                        profileImage={image1}
                        review='“leave the work to a professional dealer and expect a higher selling price than if you sell privately and good service price than if you sell privately and good service”'
                        name2='Erik Madsen'
                        profileImage2={image1}
                        review2='“leave the work to a professional dealer and expect a higher selling price than if you sell privately and good service price than if you sell privately and good service”'
                    />
                    <TestimonialColumn
                        mt={7}
                        mb={5}
                        name='Erik Madsen'
                        profileImage={image1}
                        review='“leave the work to a professional dealer and expect a higher selling price than if you sell privately and good service price than if you sell privately and good service”'
                        name2='Erik Madsen'
                        profileImage2={image1}
                        review2='“leave the work to a professional dealer and expect a higher selling price than if you sell privately and good service price than if you sell privately and good service”'
                    />
                </Grid>
            </Container>
        </Box>
    );
};

export default Testimonial;