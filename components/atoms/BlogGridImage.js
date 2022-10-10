import { Box, Image } from '@chakra-ui/react';
import { Image as NextImage } from 'next/image';
import React from 'react';

const BlogGridImage = ({ imageSrc }) => {
    return (
        <Box position='relative'>
            <Image as={NextImage} alt='' src={imageSrc?.src} borderRadius={8} width='100%' minHeight={{ lg: '260px' }} objectFit='cover'></Image>
            <Box position='absolute' inset={0} bg='rgba(0, 0, 0, 0.4)' borderRadius={8}></Box>
            {/* <Box position='absolute' bottom={6} left={6} borderTop='1px solid' borderTopColor='brand.btn' color='white' px={1}> CAR ADVICE</Box> */}
        </Box>
    );
};

export default BlogGridImage;