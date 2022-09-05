import { Heading } from '@chakra-ui/react';
import React from 'react';

const SectionTitle = ({ children, color, baseFont, fontLg, textAlign }) => {
    return (
        <Heading color={color} fontSize={{ base: baseFont || '36px', lg: fontLg || '48px' }} textAlign={textAlign}>
            {children}
        </Heading>
    );
};

export default SectionTitle;