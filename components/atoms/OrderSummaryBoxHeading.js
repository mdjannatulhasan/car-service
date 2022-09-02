import { Heading } from '@chakra-ui/react';
import React from 'react';

const OrderSummaryBoxHeading = ({ children }) => {
    return (
        <Heading fontSize={20} color='white' fontWeight={500} mb={1}>{children}</Heading>
    );
};

export default OrderSummaryBoxHeading;