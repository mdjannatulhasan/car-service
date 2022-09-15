import { Heading } from '@chakra-ui/react';
import React from 'react';

const AllServiceSliderTitle = ({ children, fontWeight }) => {
    return (
        <Heading fontSize={16} fontWeight={fontWeight || 500} wordBreak='break-all'>{children}</Heading>
    );
};

export default AllServiceSliderTitle;