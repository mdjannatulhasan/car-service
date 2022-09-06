import { CheckCircleIcon } from '@chakra-ui/icons';
import { Flex } from '@chakra-ui/react';
import { CheckIcon } from '@heroicons/react/solid';
import React from 'react';
import TextPrimary from './TextPrimary';

const CheckIconBullet = ({ text }) => {
    return (
        <Flex align='center' gap={3} fontSize={{ base: 18, lg: 22 }} color='#4B4B4B'>
            <TextPrimary><CheckCircleIcon /></TextPrimary>{text}
        </Flex>
    );
};

export default CheckIconBullet;