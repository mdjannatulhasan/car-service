import { Heading } from '@chakra-ui/react';
import React from 'react';

const HeroTitle = ({ children }) => {
    return (
        <Heading fontSize={{ base: 40, lg: 55 }} lineHeight='1.1em'>
            {children}
        </Heading>
    );
};

export default HeroTitle;