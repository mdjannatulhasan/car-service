import { Heading } from '@chakra-ui/react';
import React from 'react';

const ReviewSliderTitle = ({ children, fontSize }) => {
    return (
        <Heading as='h3' fontSize={fontSize || 30}>{children}</Heading>
    );
};

export default ReviewSliderTitle;