import { Heading } from '@chakra-ui/react';
import React from 'react';

const BlogOrangeTitle = ({ children, color }) => {
    return (
        <Heading as='h3' fontSize={{ base: '22px', lg: '26px' }} fontWeight='500' mt={6} color={color || 'brand.400'}>
            {children}
        </Heading>
    );
};

export default BlogOrangeTitle;