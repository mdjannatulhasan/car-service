import { Box, Container } from '@chakra-ui/react';
import React from 'react';
import { Navigation } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import PrimaryButton from '../../components/atoms/PrimaryButton';
import SectionTitle from '../../components/atoms/SectionTitle';
import TextBlock from '../../components/atoms/TextBlock';
import TextPrimary from '../../components/atoms/TextPrimary';
import ServicesSlider from '../../components/molecules/LandingPage/ServicesSlider';
import GetFeaturedServices from '../../hooks/GetFeaturedServices';
import GetServices from '../../hooks/GetServices';

const AllServices = ({ path, imgWithBg, title }) => {
    const { servicesData, isLoading } = GetServices();
    return (
        <Box as='section' pt={16} pb={12} px={{ base: 5, lg: 0 }}>
            <Container maxW='container.2xl' pb={8} textAlign='center'>
                <SectionTitle>{title || 'Utvalgte tjenester'}</SectionTitle>
                <TextBlock>Les mer eller bestill en av våre tjnester</TextBlock>
                <Box>
                    <ServicesSlider imgWithBg={imgWithBg} data={servicesData} isLoading={isLoading} path={path} />
                </Box>
                <Box mt={8}>
                    <PrimaryButton>Flere Tjenester</PrimaryButton>
                </Box>
            </Container>
        </Box>
    );
};

export default AllServices;