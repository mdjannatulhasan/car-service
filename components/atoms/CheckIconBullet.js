import { CheckCircleIcon } from '@chakra-ui/icons';
import { Flex, Text } from '@chakra-ui/react';
import { CheckIcon } from '@heroicons/react/solid';
import React from 'react';
import TextPrimary from './TextPrimary';

const CheckIconBullet = ({ text, fontSizeSm, fontSize }) => {
    return (
        <Flex align='center' gap={3} fontSize={{ base: fontSizeSm || 18, lg: fontSize || 22 }} color='#4B4B4B'>
            <Text color='brand.checkIcon'><CheckIcon width={22} /></Text>{text}
        </Flex>
    );
};

export default CheckIconBullet;