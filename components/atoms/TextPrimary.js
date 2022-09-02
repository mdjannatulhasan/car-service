import { Box } from '@chakra-ui/react';
import React from 'react';

const TextPrimary = ({ children }) => {
    return (
        <Box as='span' color='brand.400'>
            {children}
        </Box>
    );
};

export default TextPrimary;