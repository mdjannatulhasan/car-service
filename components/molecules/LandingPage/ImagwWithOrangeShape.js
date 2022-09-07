import { Box, Image } from '@chakra-ui/react';
import React from 'react';
import orangeShape from './../../../images/orangeShape.png'

const ImagwWithOrangeShape = ({ imageSec }) => {
    return (
        <Box position='relative'>
            <Image alt='' src={imageSec?.src} borderRadius='30px' position='relative' zIndex={2}></Image>
            <Image alt='' src={orangeShape?.src} position='absolute' borderTopRightRadius='30px' right={0} top={0} zIndex={1} maxH='110%'></Image>
        </Box>
    );
};

export default ImagwWithOrangeShape;