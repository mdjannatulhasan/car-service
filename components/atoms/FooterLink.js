import { Link } from '@chakra-ui/react';
import React from 'react';

const FooterLink = ({ children, url }) => {
    return (
        <Link color='#b0bace' href={url} _hover={{ color: 'white' }}>
            {children}
        </Link>
    );
};

export default FooterLink;