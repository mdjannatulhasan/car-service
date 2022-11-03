import { Box, Container } from '@chakra-ui/react';
import React from 'react';
import PrimaryButton from '../../components/atoms/PrimaryButton';
import SectionTitle from '../../components/atoms/SectionTitle';
import TextBlock from '../../components/atoms/TextBlock';
import ServicesSlider from '../../components/molecules/LandingPage/ServicesSlider';

const AllServices = ({ path, imgWithBg, title, services, smallText }) => {
    return (
        <Box as='section' pt={16} pb={12} px={{ base: 5, lg: 0 }}>
            <Container maxW='container.2xl' pb={8} textAlign='center'>
                <SectionTitle>{title || 'Utvalgte tjenester'}</SectionTitle>
                {smallText ? null : <TextBlock>Les mer eller bestill en av våre tjnester</TextBlock>}
                <Box mt={5}>
                    <ServicesSlider imgWithBg={imgWithBg} data={services} path={path} />
                </Box>
                <Box mt={8}>
                    <PrimaryButton url='/tjenester'>Flere Tjenester</PrimaryButton>
                </Box>
            </Container>
        </Box>
    );
};

export default AllServices;