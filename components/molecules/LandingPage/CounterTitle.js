import { Box, Flex, Text } from '@chakra-ui/react';
import React from 'react';

const CounterTitle = ({ number, normalText, boldText }) => {
    return (
        <Flex align='center' gap={5}>
            <Box color='#FF773D' fontSize={{ base: '46px', lg: '70px' }} fontWeight={700}>{number}</Box>
            <Box fontSize={{ base: 20, lg: 26 }} textAlign='left' borderLeft='2px solid' borderColor='#ffffffc4' paddingLeft={5}>
                <Text fontWeight={300}>{normalText}</Text>
                <Text fontWeight={600}>{boldText}</Text>
            </Box>
        </Flex>
    );
};

export default CounterTitle;