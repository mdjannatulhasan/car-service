import { Heading } from '@chakra-ui/react';
import React from 'react';

const BlogTitle = ({ children, mt }) => {
    return (
        <Heading as='h2' fontSize={{ base: '26px', lg: '36px' }} fontWeight='500' mt={mt || 0}>
            {children}
        </Heading>
    );
};

export default BlogTitle;