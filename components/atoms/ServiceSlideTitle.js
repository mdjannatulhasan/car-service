import { Heading } from '@chakra-ui/react';
import React from 'react';

const ServiceSlideTitle = ({ children, color }) => {
    return (
        <Heading fontSize={30} color={color || 'white'} pt={4}>{children}</Heading>
    );
};

export default ServiceSlideTitle;