import { Box, Container, Grid, GridItem } from '@chakra-ui/react';
import React from 'react';
import SectionTitle from '../../components/atoms/SectionTitle';

const BrandService = () => {
    return (
        <Box as='section' bg='#f7f7f7' py={16}>
            <Container maxW='container.2xl'>
                <Grid templateColumns={{ lg: 'repeat(2,1fr)' }}>
                    <GridItem>

                    </GridItem>
                    <GridItem>
                        <SectionTitle>
                            Service på alle bilmerker
                        </SectionTitle>
                    </GridItem>
                </Grid>
            </Container>
        </Box>
    );
};

export default BrandService;