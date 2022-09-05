import { Box, Container, Grid, GridItem } from '@chakra-ui/react';
import React from 'react';
import SectionTitle from '../../components/atoms/SectionTitle';
import IconWithDescription from '../../components/molecules/LandingPage/iconWithDescription';

const OrderService = () => {
    return (
        <Box as='section' bg='#F7F7F7' py={16}>
            <Container maxW='container.2xl'>
                <Grid templateColumns={{ lg: 'repeat(2,1fr)' }} color='white' gap={5}>
                    <GridItem bg='linear-gradient(180deg, #FF9355 0%, #FF9F4E 61.78%);' py={10} px={8} borderRadius='10px'>
                        <SectionTitle fontLg='42px' textAlign='center'>Bestill online</SectionTitle>
                        <IconWithDescription />
                    </GridItem>
                    <GridItem bg='linear-gradient(163.52deg, #515056 11.42%, #38373C 67.85%);' py={10} px={8} borderRadius='10px'>
                        <SectionTitle fontLg='42px' textAlign='center'>Våre tjenester</SectionTitle>
                    </GridItem>
                </Grid>
            </Container>
        </Box>
    );
};

export default OrderService;