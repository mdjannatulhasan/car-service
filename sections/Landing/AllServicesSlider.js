import { Box, Container } from '@chakra-ui/react';
import React from 'react';
import SectionTitle from '../../components/atoms/SectionTitle';
import TextPrimary from '../../components/atoms/TextPrimary';
import ServicesSlider from '../../components/molecules/LandingPage/ServicesSlider';
import WorkshopSlider from '../../components/molecules/LandingPage/WorkshopSlider';
import GetWorkshops from '../../hooks/GetWorkshops';

const AllServicesSlider = ({ path }) => {
    const { workshopData, isLoading } = GetWorkshops();
    console.log(workshopData)
    return (
        <Box as='section' pt={16} pb={12} px={{ base: 5, lg: 0 }} bg='#F7F7F7'>
            <Container maxW='container.2xl' pb={8} textAlign='center'>
                <SectionTitle>Våre <TextPrimary>Verksteder</TextPrimary></SectionTitle>
                <Box mt={8}>
                    <WorkshopSlider roundedBg='#58F267' workshopData={workshopData} isLoading={isLoading} path={path} />
                </Box>
            </Container>
        </Box>
    );
};

export default AllServicesSlider;