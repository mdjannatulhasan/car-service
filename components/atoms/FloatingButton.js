import { Box, Container, Flex, Link, Menu, MenuButton, MenuItem, MenuList, Text } from '@chakra-ui/react';
import { MenuAlt1Icon } from '@heroicons/react/solid';
import React, { useCallback, useEffect, useState } from 'react';

const FloatingButton = () => {
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            setScrollY(window.scrollY);
        };

        // just trigger this so that the initial state 
        // is updated as soon as the component is mounted
        // related: https://stackoverflow.com/a/63408216
        handleScroll();

        window.addEventListener("scroll", handleScroll);
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    console.log(scrollY)
    return (
        <Container position='fixed' maxW='container.2xl' left='50%' transform='translateX(-50%)' width='100%' zIndex={80}>
            <Menu>
                <MenuButton bg='white' className='menuBtn'>
                    <Flex boxShadow='0 0.0625rem 0.375rem rgb(0 0 0 / 16%)' p={2} align='center'>
                        <MenuAlt1Icon width={30} />
                        <Box className={`floatingBtnTxt ${scrollY > 10 && 'hideTxt'}`}>
                            <Text>Menu</Text>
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

export default FloatingButton;