import { Box, Container } from '@chakra-ui/react';
import React from 'react';
import SectionTitle from '../../components/atoms/SectionTitle';
import TextPrimary from '../../components/atoms/TextPrimary';
import ServicesSlider from '../../components/molecules/LandingPage/ServicesSlider';
import GetWorkshops from '../../hooks/GetWorkshops';

const AllServicesSlider = ({ path }) => {
    const { data, isLoading } = GetWorkshops();
    return (
        <Box as='section' pt={16} pb={12} px={{ base: 5, lg: 0 }}>
            <Container maxW='container.2xl' pb={8} textAlign='center'>
                <SectionTitle>Våre <TextPrimary>Verksteder</TextPrimary></SectionTitle>
                <Box mt={8}>
                    <ServicesSlider roundedBg='#58F267' data={data} isLoading={isLoading} path={path} />
                </Box>
            </Container>
        </Box>
    );
};

export default AllServicesSlider;