import { Box, Flex, Heading, Image, Text } from '@chakra-ui/react';
import React from 'react';
import { Image as NextImage } from 'next/image';

const IconWithDescription = ({ imageNew, number, title, desc, connector }) => {
    return (
        <Flex align='center' gap={4} mb={6} position='relative'>
            <Text fontSize='32px' fontWeight={500} color='rgba(255,255,255,.40)'>{number}</Text>
            <Flex bg='rgba(255,255,255,0.25)' height='70px' width='70px' borderRadius='100px' align='center' justify='center' display={{ base: 'none', lg: 'flex' }}>
                <Image as={NextImage} alt='/' src={imageNew?.src}></Image>
            </Flex>
            <Box maxW='320px'>
                <Heading as='h4' fontWeight={500} fontSize={20}>{title}</Heading>
                <Text fontSize={14} mt={2}>{desc}</Text>
            </Box>
            {connector && <Box display={{ base: 'none', lg: 'block' }} height='49px' width='1px' borderLeft='1px dashed white' position='absolute' top='83px' left='87px'></Box>}
        </Flex>
    );
};

export default IconWithDescription;