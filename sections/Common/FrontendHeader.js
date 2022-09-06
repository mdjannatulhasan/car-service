import { Box, Button, Container, Flex, Grid, GridItem, HStack, IconButton, Image, Link, Menu, MenuButton, MenuItem, MenuList } from '@chakra-ui/react';
import { ArrowRightIcon, MenuAlt1Icon, XIcon } from '@heroicons/react/solid'
import React, { useState } from 'react';
import FloatingButton from '../../components/atoms/FloatingButton';
import PrimaryButton from '../../components/atoms/PrimaryButton';
import GetServices from '../../hooks/GetServices';
import fixbilLogo from './../../images/logo.png'

const FrontendHeader = () => {
    const [open, setOpen] = useState(false);
    const menuOpen = () => {
        setOpen(!open);
        console.log(open)
    }
    const { servicesData } = GetServices();

    return (
        <>
            <FloatingButton />
            <Box position='relative'>
                <Container maxW='container.2xl' >
                    <Flex justify='space-between' py={2} align='center'>
                        <Button bg='transparent' _hover='transparent' onClick={menuOpen} px={0}>{!open && <MenuAlt1Icon width={26} />} {open && <XIcon width={20} />} Menu</Button>
                        <Image alt='' src={fixbilLogo?.src}></Image>
                        <Box><PrimaryButton>Bestill Time</PrimaryButton></Box>
                    </Flex>
                </Container>
                <Flex position='absolute' bg='white' left={0} right={0} zIndex='90' height={!open ? '0px' : '550px'} overflow='hidden' transition='all 250ms ease-in' boxShadow='0 5px 0.375rem rgb(0 0 0 / 10%)' align='center'>
                    <Container maxW='container.2xl' py={{ base: 10, lg: 16 }}>
                        <Grid templateColumns='repeat(2,1fr)' gap={16}>
                            <GridItem>
                                <Link fontSize={24} borderBottom='1px solid' borderBottomColor='blackAlpha.500' display='block' _hover={{ textDecoration: 'none', color: 'brand.500' }} mb={5} pb={1} fontWeight={600}><Flex justify='space-between' align='center'><Box as='span'>Tjenester</Box> <Box as='span'><ArrowRightIcon width={20} /></Box></Flex>
                                </Link>
                                <Grid templateColumns='repeat(2,1fr)' gap={2}>
                                    {servicesData?.data.map(service => <Link key={service?.id} href={`/tjenester/${service?.slug}`} fontSize={18} _hover={{ textDecoration: 'none', color: 'brand.500' }}>{service?.name}</Link>)}
                                </Grid>
                            </GridItem>
                            <GridItem>
                                <Link fontSize={24} borderBottom='1px solid' borderBottomColor='blackAlpha.500' display='block' _hover={{ textDecoration: 'none', color: 'brand.500' }} mb={7} pb={1} fontWeight={600}><Flex justify='space-between' align='center'><Box as='span'>Verksteder</Box> <Box as='span'><ArrowRightIcon width={20} /></Box></Flex>
                                </Link>
                                <Link fontSize={24} borderBottom='1px solid' borderBottomColor='blackAlpha.500' display='block' _hover={{ textDecoration: 'none', color: 'brand.500' }} mb={7} pb={1} fontWeight={600}><Flex justify='space-between' align='center'><Box as='span'>Om oss</Box> <Box as='span'><ArrowRightIcon width={20} /></Box></Flex>
                                </Link>
                                <Link fontSize={24} borderBottom='1px solid' borderBottomColor='blackAlpha.500' display='block' _hover={{ textDecoration: 'none', color: 'brand.500' }} mb={7} pb={1} fontWeight={600}><Flex justify='space-between' align='center'><Box as='span'>Kontakt</Box> <Box as='span'><ArrowRightIcon width={20} /></Box></Flex>
                                </Link>
                                <Link fontSize={24} borderBottom='1px solid' borderBottomColor='blackAlpha.500' display='block' _hover={{ textDecoration: 'none', color: 'brand.500' }} mb={7} pb={1} fontWeight={600}><Flex justify='space-between' align='center'><Box as='span'>Tjenester</Box> <Box as='span'><ArrowRightIcon width={20} /></Box></Flex>
                                </Link>
                            </GridItem>
                        </Grid>
                    </Container>
                </Flex>
            </Box>

        </>
    );
};

export default FrontendHeader;