import { Heading } from '@chakra-ui/react';
import React from 'react';

const SectionTitle = ({ children, color, baseFont, fontLg, textAlign }) => {
    return (
        <Heading color={color || 'inherit'} fontWeight={600} fontSize={{ base: '28px', md: baseFont || '36px', lg: fontLg || '42px' }} textAlign={textAlign || 'inherit'}>
            {children}
        </Heading>
    );
};

export default SectionTitle;