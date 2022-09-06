import { Box, Container, Flex, Grid, GridItem, Input, VStack } from '@chakra-ui/react';
import React from 'react';
import FooterColumnTitle from '../../components/atoms/FooterColumnTitle';
import FooterLink from '../../components/atoms/FooterLink';
import PrimaryButton from '../../components/atoms/PrimaryButton';

const FrontendFooter = () => {
    return (
        <Box as='footer' bg='linear-gradient(163.52deg, #515056 11.42%, #38373C 67.85%);' py={16}>
            <Container maxW='container.xl'>
                <Grid templateColumns={{ lg: 'repeat(5, 1fr)' }} gap={10}>
                    <GridItem order={{ base: 2, lg: 1 }}>
                        <VStack spacing={7} align={{ base: 'center', lg: 'flex-start' }}>
                            <FooterColumnTitle>Information</FooterColumnTitle>
                            <FooterLink>Newsroom</FooterLink>
                            <FooterLink>Story</FooterLink>
                            <FooterLink>Career</FooterLink>
                            <FooterLink>Investor Relations</FooterLink>
                            <FooterLink>Reward Program</FooterLink>
                            <FooterLink>Daily Information</FooterLink>
                            <FooterLink>Paying by invoice</FooterLink>
                        </VStack>
                    </GridItem>
                    <GridItem order={{ base: 3, lg: 2 }}>
                        <VStack spacing={7} align={{ base: 'center', lg: 'flex-start' }}>
                            <FooterColumnTitle>Information</FooterColumnTitle>
                            <FooterLink>Newsroom</FooterLink>
                            <FooterLink>Story</FooterLink>
                            <FooterLink>Career</FooterLink>
                            <FooterLink>Investor Relations</FooterLink>
                            <FooterLink>Reward Program</FooterLink>
                            <FooterLink>Daily Information</FooterLink>
                            <FooterLink>Paying by invoice</FooterLink>
                        </VStack>
                    </GridItem>
                    <GridItem order={{ base: 4, lg: 3 }}>
                        <VStack spacing={7} align={{ base: 'center', lg: 'flex-start' }}>
                            <FooterColumnTitle>Information</FooterColumnTitle>
                            <FooterLink>Newsroom</FooterLink>
                            <FooterLink>Story</FooterLink>
                            <FooterLink>Career</FooterLink>
                            <FooterLink>Investor Relations</FooterLink>
                            <FooterLink>Reward Program</FooterLink>
                            <FooterLink>Daily Information</FooterLink>
                            <FooterLink>Paying by invoice</FooterLink>
                        </VStack>
                    </GridItem>
                    <GridItem colSpan={{ md: 2 }} order={{ base: 1, lg: 4 }}>
                        <VStack spacing={7} align={{ base: 'center', lg: 'flex-start' }}>
                            <FooterColumnTitle>Join for Newsletter</FooterColumnTitle>
                            <FooterColumnTitle color='orange.400'>News, Sales</FooterColumnTitle>
                            <Flex bg='#ffffff' align='center' borderRadius={6} width="100%">
                                <Input type='email' placeholder='Your Email' borderColor='transparent' />
                                <PrimaryButton>JOIN</PrimaryButton>
                            </Flex>
                        </VStack>
                    </GridItem>
                </Grid>
            </Container>
        </Box>
    );
};

export default FrontendFooter;