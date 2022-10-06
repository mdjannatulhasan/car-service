import { Box, Flex, Image, Text } from '@chakra-ui/react';
import React from 'react';

const TestimonialCard = ({ name, profileImage, review, mb }) => {
    return (
        <Flex direction='column' justify='center' background='FFFFFF' boxShadow='0px 10px 12px -3px rgba(0, 0, 0, 0.1), 0px 4px 6px -2px rgba(0, 0, 0, 0.05)' p={5} fontSize={14} mb={mb} borderRadius={6} minH='180px'>
            <Text fontWeight={300} fontStyle='italic'>{review}</Text>
            <Flex gap={2} align='center' mt={3}>
                {/* <Image as={NextImage} alt='' src={profileImage} boxSize='30px' borderRadius={100}></Image> */}
                <Text>{name}</Text>
            </Flex>
        </Flex>
    );
};

export default TestimonialCard;