import { GridItem, Heading, Image } from '@chakra-ui/react';
import React from 'react';

const IconWithTitle = ({ title, imageNew }) => {
    return (
        <GridItem textAlign='center'>
            <Image alt='' src={imageNew?.src} boxSize={{ base: '40px', lg: '60px' }} mx='auto'></Image>
            <Heading as='h4' fontWeight={500} fontSize={{ base: 18, lg: 20 }} mt={3}>{title}</Heading>
        </GridItem>
    );
};

export default IconWithTitle;