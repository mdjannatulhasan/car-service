import { Box, Container, Grid, GridItem } from '@chakra-ui/react';
import React from 'react';
import SectionTitle from '../../components/atoms/SectionTitle';

const OrderService = () => {
    return (
        <Box as='section' bg='#F7F7F7' py={16}>
            <Container maxW='container.2xl'>
                <Grid templateColumns={{ lg: 'repeat(2,1fr)' }}>
                    <GridItem bg='linear-gradient(180deg, #FF9355 0%, #FF9F4E 61.78%);' py={10} px={8}>
                        <SectionTitle fontLg='42px' textAlign='center'>Bestill online</SectionTitle>
                    </GridItem>
                    <GridItem>
                        <SectionTitle fontLg='42px'>Bestill online</SectionTitle>
                    </GridItem>
                </Grid>
            </Container>
        </Box>
    );
};

export default OrderService;