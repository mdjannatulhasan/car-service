import { Heading } from '@chakra-ui/react';
import React from 'react';

const OrderSummaryHeader = ({ children, mb }) => {
    return (
        <Heading color='white' fontSize='30' mb={mb}>{children} </Heading>
    );
};

export default OrderSummaryHeader;