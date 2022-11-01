import { Box, Container, Grid, GridItem, Text } from '@chakra-ui/react';
import React from 'react';
import PrimaryButton from '../../components/atoms/PrimaryButton';
import SectionText300 from '../../components/atoms/SectionText300';
import SectionTitle from '../../components/atoms/SectionTitle';
import ImagwWithOrangeShape from '../../components/molecules/LandingPage/ImagwWithOrangeShape';
import brandService from '../../images/fixbil_baby_ny.jpg'

const VerkstederService = ({ name, secondSecTitle, title, description, secondTitle, secDescription, omoss = false }) => {
    return (
        <Box as='section' pt={16} pb={0}>
            <Container maxW='container.2xl' bg='#f7f7f7' py={12} borderRadius={8} px={8}>
                <Grid templateColumns={{ lg: 'repeat(5,1fr)' }} gap={10} alignItems='center'>
                    <GridItem colSpan={{ lg: 2 }} mb={{ base: 4, lg: 0 }} height='100%' pb={6}>
                        <ImagwWithOrangeShape imageSec={brandService} />
                    </GridItem>
                    <GridItem colSpan={{ lg: 3 }}>
                        <Box>
                            <Text fontSize={{ base: '26px', lg: '30px' }} fontWeight={600} color='#4B4B4B'>
                                {title || 'Verksted og Service'}
                            </Text>
                            <SectionText300>
                                {description || 'Hos Fixbil Arna ønsker vi deg velkommen til et topp moderne bilverksted på Arna. Våre vennlige ansatte sørger for at du får en god opplevelse og vi legger vekt på kvalitetssikring gjennom alle ledd før bilen blir tilbakelevert. Hver enkelt kunde får personlig oppfølging, og vi går alltid nøye gjennom informasjon om pris og reparasjon før arbeidet utføres, slik at du ikke trenger å vær redd for uforutsette kostnader.'}
                            </SectionText300>
                        </Box>
                        {secondSecTitle && <Box mt={5}>
                            <Text fontSize={{ base: '26px', lg: '30px' }} fontWeight={600} color='#4B4B4B'>
                                {secondSecTitle || 'Verksted og Service'}
                            </Text>
                            <SectionText300>
                                {secDescription || 'Hos Fixbil Arna ønsker vi deg velkommen til et topp moderne bilverksted på Arna. Våre vennlige ansatte sørger for at du får en god opplevelse og vi legger vekt på kvalitetssikring gjennom alle ledd før bilen blir tilbakelevert. Hver enkelt kunde får personlig oppfølging, og vi går alltid nøye gjennom informasjon om pris og reparasjon før arbeidet utføres, slik at du ikke trenger å vær redd for uforutsette kostnader.'}
                            </SectionText300>
                        </Box>}
                        {!omoss && <Box mt={8}>
                            <Text fontSize={{ base: '26px', lg: '30px' }} fontWeight={600} color='#4B4B4B'>
                                Verksted og Service
                            </Text>
                            <SectionText300>
                                Alt arbeidet hos Fixbil {`${secondTitle}`} blir utført av spesialiserte mekanikere og vi garanterer både arbeid og bildeler til konkurransedyktige priser. Du kan være sikker på at det blir brukt utstyr av topp kvalitet ved alle reparasjoner.
                            </SectionText300>

                        </Box>}
                        <Box mt={8}>
                            <PrimaryButton url='/bestill-time'>Bestill Time</PrimaryButton>
                        </Box>
                    </GridItem>
                </Grid>
            </Container>
        </Box>
    );
};

export default VerkstederService;