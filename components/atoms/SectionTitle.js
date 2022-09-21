import { Heading } from '@chakra-ui/react';
import React from 'react';

const SectionTitle = ({ children, color, baseFont, fontLg, textAlign, mb, mt }) => {
    return (
        <Heading color={color || 'inherit'} fontWeight={600} fontSize={{ base: '28px', md: baseFont || '36px', lg: fontLg || '42px' }} textAlign={textAlign || 'inherit'} mb={mb} mt={mt}>
            {children}
        </Heading>
    );
};

export default SectionTitle;