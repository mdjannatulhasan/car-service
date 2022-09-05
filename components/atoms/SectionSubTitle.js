import { Box, Text } from '@chakra-ui/react';
import React from 'react';

const SectionSubTitle = ({ color, text, coloredText, fontSize, fontWeight, mt }) => {
    return (
        <Text color={color || 'inherit'} fontSize={{ base: fontSize - 6 || 20, lg: fontSize || 22 }} fontWeight={fontWeight || 600} pb={2} mt={mt}>
            {text || 'Utsett faktura uten renter'} <Box as='span' color='brand.700'>{coloredText}</Box>
        </Text>
    );
};

export default SectionSubTitle;