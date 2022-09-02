import { Link } from '@chakra-ui/react';
import { Link as nextLink } from 'next/link';
import React from 'react';

const PrimaryButton = ({ url, children, bg, display }) => {
    return (
        <Link as={nextLink} href={url} bg={bg || 'brand.btn'} px={{ base: 6, lg: 8 }} py={{ base: 3, lg: 5 }} textTransform='uppercase' color='white' borderRadius={6} fontWeight={600} _hover={{ textDecoration: 'none', bg: 'brand.500' }} textAlign='center' display={display || 'inline'} lineHeight={{ lg: '27px' }}>
            {children}
        </Link>
    );
};

export default PrimaryButton;