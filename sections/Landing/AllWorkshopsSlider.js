import { Box, Container } from '@chakra-ui/react';
import React from 'react';
import SectionTitle from '../../components/atoms/SectionTitle';
import TextPrimary from '../../components/atoms/TextPrimary';
import WorkshopSlider from '../../components/molecules/LandingPage/WorkshopSlider';

const AllWorkshopsSlider = ({ path, workshops }) => {
    return (
        <Box as='section' pt={16} pb={12} px={{ base: 5, lg: 0 }}>
            <Container maxW='container.2xl' pb={8} textAlign='center'>
                <SectionTitle>Våre <TextPrimary>Verksteder</TextPrimary></SectionTitle>
                <Box mt={8}>
                    <WorkshopSlider roundedBg='#58F267' workshopData={workshops} isLoading={isLoading} path={path} />
                </Box>
            </Container>
        </Box>
    );
};

export default AllWorkshopsSlider;