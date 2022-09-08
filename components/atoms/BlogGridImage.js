import { Box, Image } from '@chakra-ui/react';
import React from 'react';

const BlogGridImage = ({ imageSrc }) => {
    return (
        <Box position='relative'>
            <Image alt='' src={imageSrc?.src} borderRadius={8} width='100%'></Image>
            <Box position='absolute' inset={0} bg='rgba(0, 0, 0, 0.4)' borderRadius={8}></Box>
        </Box>
    );
};

export default BlogGridImage;