import { Box, Container, Flex, Image, Link, Menu, MenuButton, MenuItem, MenuList, Text } from '@chakra-ui/react';
import { MenuAlt1Icon, PhoneIcon } from '@heroicons/react/solid';
import React, { useCallback, useEffect, useState } from 'react';
import favicon from './../../images/favicon.svg'

const FloatingCallButton = () => {
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            setScrollY(window.scrollY);
        };
        handleScroll();

        window.addEventListener("scroll", handleScroll);
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);
    return (
        <Container position='fixed' maxW='container.2xl' left='50%' transform='translateX(-50%)' width='100%' zIndex={80} top={{ lg: '' }} bottom={{ base: '20px' }} textAlign='right'>
            <Menu>
                <MenuButton bg='#58F267' className='menuBtn' borderRadius={100}>
                    <Flex boxShadow='0 0.0625rem 0.375rem rgb(0 0 0 / 16%)' p={2} align='center' borderRadius={100} border='3px solid #58F267' _hover={{ borderColor: 'brand.btn' }}>
                        <Box height={6} width={6}><PhoneIcon /></Box>
                        <Box className={`floatingBtnTxt call ${scrollY > 10 && 'hideTxt'}`}>
                            <Text px={3}>Ring Oss</Text>
                        </Box>
                    </Flex>
                </MenuButton>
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
        </Container>
    );
};

export default FloatingCallButton;