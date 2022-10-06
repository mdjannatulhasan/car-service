import { Box, Button, Container, Flex, Grid, GridItem, HStack, IconButton, Image, Link, Menu, MenuButton, MenuItem, MenuList } from '@chakra-ui/react';
import { ArrowRightIcon, MenuAlt1Icon, MenuAlt3Icon, XIcon } from '@heroicons/react/solid'
import React, { useState } from 'react';
import FloatingButton from '../../components/atoms/FloatingButton';
import FloatingCallButton from '../../components/atoms/FloatingCallButton';
import PrimaryButton from '../../components/atoms/PrimaryButton';
import useServices, { getServices } from '../../hooks/useServices';
import fixbilLogo from './../../images/Logo_Fixbil.png'
import { Image as NextImage } from 'next/image';

const FrontendHeader = ({ services }) => {
    const [open, setOpen] = useState(false);
    const menuOpen = () => {
        setOpen(!open);
    }

    return (
        <>
            <Box position='fixed' top={0} left={0} right={0} bg='white' zIndex={90}>
                <Container maxW='container.2xl' position='relative' zIndex={100} bg='white'>
                    <FloatingButton />
                    <Flex justify='space-between' py={2} align='center'>
                        <Button title='Menu Button' bg='transparent' _hover='transparent' onClick={menuOpen} px={0} minW='100px' justifyContent={{ base: 'right', lg: 'left' }} order={{ base: 3, lg: 1 }}><Box as='span' display={{ base: 'none', lg: 'block' }}>{!open && <MenuAlt1Icon width={26} />}</Box> <Box as='span' display={{ base: 'block', lg: 'none' }}>{!open && <MenuAlt3Icon width={26} />}</Box> {open && <XIcon width={20} />}</Button>
                        <Link href='/' order={{ base: 1, lg: 2 }}><Image as={NextImage} alt='' height='40px' src={fixbilLogo?.src}></Image></Link>
                        {/* <Box display={{ base: 'none', lg: 'block' }} visibility={open && 'hidden'}><PrimaryButton>Bestill Time</PrimaryButton></Box> */}
                        <Box order={{ base: 3, lg: 4 }} display={{ base: 'none', lg: 'block' }}><PrimaryButton url='/bestill-time'>Bestill Time</PrimaryButton></Box>
                    </Flex>
                </Container>
                <Flex position='absolute' bg='white' left={0} right={0} zIndex='90' top={!open ? '-500px' : '100%'} overflow='hidden' transition='all 250ms ease-in' boxShadow='0 5px 0.375rem rgb(0 0 0 / 10%)' align='center'>
                    <Container maxW='container.2xl' py={{ base: 10, lg: 16 }}>
                        <Grid templateColumns={{ lg: 'repeat(2,1fr)' }} gap={{ lg: 16 }}>
                            <GridItem>
                                <Link fontSize={24} borderBottom='1px solid' borderBottomColor='blackAlpha.500' display='block' _hover={{ textDecoration: 'none', color: 'brand.500' }} mb={5} pb={1} fontWeight={600} href='/tjenester'><Flex justify='space-between' align='center'><Box as='span'>Tjenester</Box> <Box as='span'><ArrowRightIcon width={20} /></Box></Flex>
                                </Link>
                                <Grid templateColumns='repeat(2,1fr)' gap={2} display={{ base: 'none', lg: 'grid' }}>
                                    {services?.map(service => <Link key={service?.id} href={`/tjenester/${service?.slug}`} fontSize={18} _hover={{ textDecoration: 'none', color: 'brand.500' }}>{service?.name}</Link>)}
                                </Grid>
                            </GridItem>
                            <GridItem>
                                <Link fontSize={24} borderBottom='1px solid' borderBottomColor='blackAlpha.500' display='block' _hover={{ textDecoration: 'none', color: 'brand.500' }} mb={7} pb={1} fontWeight={600} href='/verksteder'><Flex justify='space-between' align='center'><Box as='span'>Verksteder</Box> <Box as='span'><ArrowRightIcon width={20} /></Box></Flex>
                                </Link>
                                <Link fontSize={24} borderBottom='1px solid' borderBottomColor='blackAlpha.500' display='block' _hover={{ textDecoration: 'none', color: 'brand.500' }} mb={7} pb={1} fontWeight={600} href='/'><Flex justify='space-between' align='center'><Box as='span'>Om oss</Box> <Box as='span'><ArrowRightIcon width={20} /></Box></Flex>
                                </Link>
                                <Link fontSize={24} borderBottom='1px solid' borderBottomColor='blackAlpha.500' display='block' _hover={{ textDecoration: 'none', color: 'brand.500' }} mb={7} pb={1} fontWeight={600} href='/kontakt'><Flex justify='space-between' align='center'><Box as='span'>Kontakt</Box> <Box as='span'><ArrowRightIcon width={20} /></Box></Flex>
                                </Link>
                                <Link fontSize={24} borderBottom='1px solid' borderBottomColor='blackAlpha.500' display='block' _hover={{ textDecoration: 'none', color: 'brand.500' }} mb={7} pb={1} fontWeight={600} href='/artikler'><Flex justify='space-between' align='center'><Box as='span'>Blogg</Box> <Box as='span'><ArrowRightIcon width={20} /></Box></Flex>
                                </Link>
                                <Box display={{ base: 'block', lg: '' }}><PrimaryButton display='block' url='/bestill-time'>Bestill Time</PrimaryButton></Box>
                            </GridItem>
                        </Grid>
                    </Container>
                </Flex>
            </Box>

        </>
    );
};

export default FrontendHeader;
