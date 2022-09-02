import { Text } from '@chakra-ui/react';
import React from 'react';

const TextBlock = ({ children, pt, pb, fontSize }) => {
    return (
        <Text fontSize={fontSize || 18} pt={pt || 5} pb={pb || 10} color='#586a8d' textTransform='inherit'>
            {children}
        </Text>
    );
};

export default TextBlock;