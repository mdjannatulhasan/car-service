import { Heading } from '@chakra-ui/react';
import React from 'react';

const SectionTitle = ({ children, color, baseFont, fontLg }) => {
    return (
        <Heading color={color} fontSize={{ base: baseFont || '36px', lg: fontLg || '48px' }}>
            {children}
        </Heading>
    );
};

export default SectionTitle;