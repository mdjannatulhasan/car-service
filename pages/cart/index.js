import { Box, Container, Divider, Flex, Grid, GridItem, Heading, HStack, Image, Input, Select, Text, VStack } from '@chakra-ui/react';
import Head from 'next/head';
import Script from 'next/script';
import React from 'react';
import CartColumnHeading from '../../components/atoms/CartColumnHeading';
import OrderSummaryHeader from '../../components/atoms/OrderSummaryHeader';
import PrimaryButton from '../../components/atoms/PrimaryButton';
import SectionTitle from '../../components/atoms/SectionTitle';
import CartSingleItem from '../../components/molecules/Cart/CartSingleItem';
import FrontendFooter from '../../sections/Common/FrontendFooter';
import FrontendHeader from '../../sections/Common/FrontendHeader';

const index = () => {
    return (
        <>
            <Head>
                <link rel="shortcut icon" href='./../favicon.svg' />
                <title>Cart - Fixbil</title>
            </Head>
            <Script src='https://kit.fontawesome.com/5cbfd0d562.js' />
            <FrontendHeader />
            <Box as='section' bg='brand.200' py={16}>
                <Container maxW='container.xl' bg='white' px={{ base: 5, lg: 20 }} py={{ base: 8, lg: 12 }}>
                    <SectionTitle>Your Services</SectionTitle>
                    <Grid templateColumns={{ lg: 'repeat(3,1fr)' }} mt={8} gap={10}>
                        <GridItem colSpan={{ lg: 2 }}>
                            <Grid templateColumns={{ lg: 'repeat(9,1fr)' }} alignItems='center' mb={6} borderBottom='1px solid' borderBottomColor='gray.300'>
                                <GridItem colSpan={6}>
                                    <CartColumnHeading>Description</CartColumnHeading>
                                </GridItem>
                                {/* <GridItem colSpan={3}>
                                    <CartColumnHeading>Quantity</CartColumnHeading>
                                </GridItem> */}
                            </Grid>
                            <CartSingleItem
                                img='https://shuffle.dev/yofte-assets/images/waterbottle.png'
                                heading='BRILE water filter carafe'
                                description='Maecenas 0.7 commodo sit'
                                defaultValue={7}
                                min={3}
                                max={10}
                                alt=''
                            />
                            <CartSingleItem
                                img='https://shuffle.dev/yofte-assets/images/waterbottle.png'
                                alt=''
                                heading='BRILE water filter carafe'
                                description='Maecenas 0.7 commodo sit'
                                defaultValue={7}
                                min={3}
                                max={10}
                            />
                            <Divider borderColor='gray.400' my={6}></Divider>
                            <Flex align='center'>
                                <Text minW='180px' fontWeight={500}>Apply Promo Code:</Text>
                                <Input height={{ base: '48px', lg: '64px' }} fontSize={24} mr={3}></Input>
                                <PrimaryButton>Apply</PrimaryButton>
                            </Flex>
                        </GridItem>
                        <GridItem bg='linkText.400' p={8}>
                            <Flex justify='center' direction='column' height='100%'>
                                <OrderSummaryHeader>Select Workshop </OrderSummaryHeader>
                                <Select my={8} placeholder='Select option' borderColor='gray.200' _focusVisible={{ outline: 'none', borderColor: 'gray.200' }} color='white' opacity={.5}>
                                    <option value='option1'>Option 1</option>
                                    <option value='option2'>Option 2</option>
                                    <option value='option3'>Option 3</option>
                                </Select>
                                <PrimaryButton display='block'>Go to checkout</PrimaryButton>
                            </Flex>
                        </GridItem>
                    </Grid>
                </Container>
            </Box>
            <FrontendFooter />
        </>
    );
};

export default index;