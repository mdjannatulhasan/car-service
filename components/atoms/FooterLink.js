import { Link } from '@chakra-ui/react';
import React from 'react';

const FooterLink = ({ children, url }) => {
    return (
        <Link color='#dbdbdb' href={url} _hover={{ color: 'brand.400' }}>
            {children}
        </Link>
    );
};

export default FooterLink;