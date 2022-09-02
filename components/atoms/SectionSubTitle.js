import { Box, Text } from '@chakra-ui/react';
import React from 'react';

const SectionSubTitle = ({ color, text, coloredText, fontSize }) => {
    return (
        <Text color={color || 'inherit'} fontSize={{ base: fontSize || 20, lg: fontSize || 22 }} fontWeight={600} pb={2}>
            {text || 'Utsett faktura uten renter'} <Box as='span' color='brand.700'>{coloredText}</Box>
        </Text>
    );
};

export default SectionSubTitle;