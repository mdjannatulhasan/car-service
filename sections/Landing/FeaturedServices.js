import { Box, Container } from '@chakra-ui/react';
import React from 'react';
import { Navigation } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import SectionTitle from '../../components/atoms/SectionTitle';
import TextBlock from '../../components/atoms/TextBlock';
import SingleSlideAllService from '../../components/molecules/LandingPage/SingleSlideAllService';
import PrimaryButton from '../../components/atoms/PrimaryButton';
import GetServices from '../../hooks/GetServices';
import TextPrimary from '../../components/atoms/TextPrimary';
import ServicesSlider from '../../components/molecules/LandingPage/ServicesSlider';

const FeaturedServices = ({ path }) => {
    const { servicesData, isLoading } = GetServices();
    return (
        <Box as='section' pt={16} pb={12} px={{ base: 5, lg: 0 }} bg='#F7F7F7'>
            <Container maxW='container.2xl' pb={8} textAlign='center'>
                <SectionTitle>Utvalgte <TextPrimary>tjenester</TextPrimary></SectionTitle>
                <TextBlock>Les mer eller bestill en av våre tjnester</TextBlock>
                <Box>
                    <ServicesSlider data={servicesData} isLoading={isLoading} path={path} />
                </Box>
                <Box mt={10}>
                    <PrimaryButton>Alle Tjenester</PrimaryButton>
                </Box>
            </Container>
        </Box>
    );
};

export default FeaturedServices;