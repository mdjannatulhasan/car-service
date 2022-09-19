import { Box, Container } from '@chakra-ui/react';
import React from 'react';
import PrimaryButton from '../../components/atoms/PrimaryButton';
import SectionTitle from '../../components/atoms/SectionTitle';
import TextBlock from '../../components/atoms/TextBlock';
import ServicesSlider from '../../components/molecules/LandingPage/ServicesSlider';
import useFeaturedServices, { getFeaturedServices } from '../../hooks/useFeaturedServices';

const FeaturedServices = ({ path, featuredServices }) => {
    return (
        <Box as='section' pt={16} pb={12} px={{ base: 5, lg: 0 }}>
            <Container maxW='container.2xl' pb={8} textAlign='center'>
                <SectionTitle>Meste populære tjenester</SectionTitle>
                <TextBlock>Velg mellom 11 lokale verksteder</TextBlock>
                <Box>
                    <ServicesSlider data={featuredServices} path={path} />
                </Box>
                <Box mt={8}>
                    <PrimaryButton bg='btn.secondary'>Flere Tjenester</PrimaryButton>
                </Box>
            </Container>
        </Box>
    );
};

export default FeaturedServices;
