import { Heading } from '@chakra-ui/react';
import React from 'react';

const FooterColumnTitle = ({ children, color }) => {
    return (
        <Heading as='h4' fontSize={{ base: 18, lg: 20 }} color={color || 'white'}>
            {children}
        </Heading>
    );
};

export default FooterColumnTitle;