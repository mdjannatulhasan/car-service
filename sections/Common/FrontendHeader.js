import { Box, Button, Container, HStack, IconButton, Image, Link, Menu, MenuButton, MenuItem, MenuList } from '@chakra-ui/react';
import { MenuAlt1Icon } from '@heroicons/react/solid'
import React from 'react';
import fixbilLogo from './../../images/logo.png'

const FrontendHeader = () => {
    return (
        <Container maxW='container.xl' borderBottom='1px solid' borderBottomColor='blackAlpha.200'>
            <HStack spacing={6} as='header' py={3}>
                <Menu>
                    <MenuButton><MenuAlt1Icon width={30} /></MenuButton>
                    <MenuList position='relative' zIndex={100}>
                        <MenuItem>
                            <Link display='block' w='100%' href='/cart' _hover={{ textDecoration: 'none' }}>Cart</Link>
                        </MenuItem>
                        <MenuItem>
                            <Link display='block' w='100%' href='/checkout' _hover={{ textDecoration: 'none' }}>Checkout</Link>
                        </MenuItem>
                        <MenuItem>
                            <Link display='block' w='100%' href='/tjenester' _hover={{ textDecoration: 'none' }}>Tjenester</Link>
                        </MenuItem>
                        <MenuItem>
                            <Link display='block' w='100%' href='/verksteder/fixbil-arna' _hover={{ textDecoration: 'none' }}>Fixbil Arna</Link>
                        </MenuItem>
                        <MenuItem>
                            <Link display='block' w='100%' href='/tjenester/aircondition' _hover={{ textDecoration: 'none' }}>Air Condition</Link>
                        </MenuItem>
                    </MenuList>
                </Menu>
                <Link href='/'><Image src={fixbilLogo?.src} alt='Fixbil Logo'></Image></Link>
            </HStack>
        </Container>
    );
};

export default FrontendHeader;