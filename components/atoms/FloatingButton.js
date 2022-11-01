import { Box, Container, Flex, Image, Link, Menu, MenuButton, MenuItem, MenuList, Text } from '@chakra-ui/react';
import { MenuAlt1Icon } from '@heroicons/react/solid';
import { Image as NextImage } from 'next/image';
import React, { useCallback, useEffect, useState } from 'react';
import favicon from './../../images/favicon.svg'

const FloatingButton = () => {
    const [scrollY, setScrollY] = useState(0);
    const [scrollDown, setScrollDown] = useState(true)
    // console.log(scrollDown)
    useEffect(() => {
        const handleScroll = () => {
            if (scrollY > window.scrollY) {
                setScrollDown(false)
            } else if (scrollY < window.scrollY) {
                setScrollDown(true)
            }
            setScrollY(window.scrollY);
        };
        handleScroll();

        window.addEventListener("scroll", handleScroll);
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, [scrollY]);
    return (
        <Box position='absolute' right='0' transform='translateX(-30%)' zIndex={80} top={{ base: scrollDown ? '88vh' : '78vh', lg: '88vh' }} >
            <Menu>
                <MenuButton bg='#000000' className='menuBtn' borderRadius={100}>
                    <Flex boxShadow='0 0.0625rem 0.375rem rgb(0 0 0 / 16%)' p={2} align='center' borderRadius={100} border='3px solid #000000' _hover={{ borderColor: 'brand.btn' }}>
                        <Image as={NextImage} alt='favicon' src={favicon?.src} height='30px' />
                        <Box className={`floatingBtnTxt ${scrollY > 10 && 'hideTxt'}`}>
                            <Text px={3} color='#ffffff'>Menu</Text>
                        </Box>
                    </Flex>
                </MenuButton>
                <MenuList position='relative' zIndex={100}>
                    <MenuItem>
                        <Link display='block' w='100%' href='/verksteder' _hover={{ textDecoration: 'none' }}>Finn verksted</Link>
                    </MenuItem>
                    <MenuItem>
                        <Link display='block' w='100%' href='/bestill-time' _hover={{ textDecoration: 'none' }}>Bestill time</Link>
                    </MenuItem>
                    <MenuItem>
                        <Link display='block' w='100%' href='/tjenester' _hover={{ textDecoration: 'none' }}>Våre tjenester</Link>
                    </MenuItem>
                    <MenuItem>
                        <Link display='block' w='100%' href='tel:06066' _hover={{ textDecoration: 'none' }}>Ring oss</Link>
                    </MenuItem>
                </MenuList>
            </Menu>
        </Box>
    );
};

export default FloatingButton;