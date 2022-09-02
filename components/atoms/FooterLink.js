import { Link } from '@chakra-ui/react';
import React from 'react';

const FooterLink = ({ children, url }) => {
    return (
        <Link color='#909ebb' href={url} _hover={{ color: '#b0bace' }}>
            {children}
        </Link>
    );
};

export default FooterLink;