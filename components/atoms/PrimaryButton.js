import { Link } from '@chakra-ui/react';
import React from 'react';

const PrimaryButton = ({ url, children, bg, display }) => {
    return (
        <Link href={url} bg={bg || 'brand.btn'} px={{ base: 6, lg: 8 }} py={{ base: 2, lg: 3 }} textTransform='uppercase' color='white' borderRadius={4} fontWeight={500} _hover={{ textDecoration: 'none', bg: 'transparent', color: bg || 'brand.btn' }} border='1px solid' borderColor={bg || 'brand.btn'} textAlign='center' display={display || 'inline-block'} lineHeight={{ lg: '27px' }} minW='180px'>
            {children}
        </Link>
    );
};

export default PrimaryButton;