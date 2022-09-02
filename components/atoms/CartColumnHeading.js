import { Text } from '@chakra-ui/react';
import React from 'react';

const CartColumnHeading = ({ children }) => {
    return (
        <Text fontWeight={700} color='sectionText.500' pb={2}>{children}</Text>
    );
};

export default CartColumnHeading;