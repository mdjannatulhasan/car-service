import { Flex, Link } from '@chakra-ui/react';
import { Link as nextLink } from 'next/link';
import React from 'react';

const OutlineButton = ({ url, children, bg }) => {
    return (
        <Link as={nextLink} href={url} borderRadius={6} fontWeight={600} _hover={{ textDecoration: 'none', borderColor: 'brand.500' }} px={{ base: 6, lg: 8 }} py={{ base: 3, lg: 5 }} minW='200px' display='block' border='1px solid' borderColor='gray.200'>
            <Flex justify='center' gap={1}>
                {children}
            </Flex>
        </Link>
    );
};

export default OutlineButton;