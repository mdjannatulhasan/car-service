import { Box, Image } from '@chakra-ui/react';
import React from 'react';
import orangeShape from './../../../images/orangeShape.png'
import { Image as NextImage } from 'next/image';

const ImagwWithOrangeShape = ({ imageSec }) => {
    return (
        <Box position='relative' height='100%' width='100%'>
            <Image as={NextImage} alt='' src={imageSec?.src} borderRadius='30px' height='100%' width='100%' position='relative' zIndex={2} objectFit='cover'></Image>
            <Image as={NextImage} alt='' src={orangeShape?.src} position='absolute' borderTopRightRadius='30px' right={0} zIndex={1} bottom='-30px' maxH='110%'></Image>
        </Box>
    );
};

export default ImagwWithOrangeShape;
