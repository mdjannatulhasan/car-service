import { GridItem } from '@chakra-ui/react';
import React from 'react';
import TestimonialCard from './TestimonialCard';

const TestimonialColumn = ({ name, profileImage, review, name2, profileImage2, review2, mt, mb }) => {
    return (
        <GridItem mt={{ lg: mt }}>
            <TestimonialCard name={name} profileImage={profileImage} review={review} mb={mb} />
            <TestimonialCard name={name2} profileImage={profileImage2} review={review2} />
        </GridItem>
    );
};

export default TestimonialColumn;