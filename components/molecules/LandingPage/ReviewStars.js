import { Flex } from '@chakra-ui/react';
import { StarIcon } from '@heroicons/react/solid';
import React from 'react';

const ReviewStars = () => {
    return (
        <Flex>
            <StarIcon width={30} color='#ff7f0a' />
            <StarIcon width={30} color='#ff7f0a' />
            <StarIcon width={30} color='#ff7f0a' />
            <StarIcon width={30} color='#ff7f0a' />
            <StarIcon width={30} color='#ff7f0a' opacity='.4' />
        </Flex>
    );
};

export default ReviewStars;