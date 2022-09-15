import { Box, Flex, Text, VStack } from '@chakra-ui/react';
import React from 'react';

const SectionText300 = ({ children }) => {
    return (
        <Box color='#4B4B4B' fontWeight={300} mt={5}>
            {children}
        </Box>
    );
};

export default SectionText300;