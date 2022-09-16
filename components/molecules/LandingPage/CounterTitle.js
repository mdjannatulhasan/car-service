import { Box, Flex, Text } from '@chakra-ui/react';
import React from 'react';

const CounterTitle = ({ number, normalText, boldText }) => {
    return (
        <Flex align='center' gap={3}>
            <Box color='brand.checkIcon' fontSize={{ base: '46px' }} fontWeight={700} minW={{ base: '86px', md: '0' }}>{number}</Box>
            <Box fontSize={{ base: 18, lg: 20 }} textAlign='left' borderLeft='2px solid' borderColor='#ffffffc4' paddingLeft={3}>
                <Text fontWeight={300}>{normalText}</Text>
                <Text fontWeight={600}>{boldText}</Text>
            </Box>
        </Flex>
    );
};

export default CounterTitle;