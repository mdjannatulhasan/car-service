import { Flex, Link } from '@chakra-ui/react';
import { Link as nextLink } from 'next/link';
import React from 'react';

const OutlineButton = ({ url, children, bg, brdrColor }) => {
    return (
        <Link as={nextLink} color={brdrColor || 'brand.btn'} href={url} borderRadius={6} fontWeight={600} _hover={{ textDecoration: 'none', bg: brdrColor, color: '#ffffff' }} px={{ base: 6, lg: 8 }} py={{ base: 2, lg: 3 }} minW='200px' display='block' border='1px solid' borderColor={brdrColor || 'gray.200'}>
            <Flex justify='center' gap={1}>
                {children}
            </Flex>
        </Link>
    );
};

export default OutlineButton;
