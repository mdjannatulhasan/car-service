import { Text } from '@chakra-ui/react';
import React from 'react';

const TextBlock = ({ children, pt, pb, fontSize, color }) => {
    return (
        <Text fontSize={{ base: 16, lg: fontSize || 18 }} pt={pt || 5} pb={pb || 10} color={color || '#586a8d'} fontWeight={300} textTransform='inherit'>
            {children}
        </Text>
    );
};

export default TextBlock;