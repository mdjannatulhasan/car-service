import { Box, Flex, Link, Text } from '@chakra-ui/react';
import { ChevronRightIcon } from '@heroicons/react/solid';
import React from 'react';
import BlogGridImage from '../../atoms/BlogGridImage';

const BlogGridItem = ({ imageSrc, url, heading, body }) => {
    return (

        <Box bg='#F7F7F7' borderRadius={8} color='#4b4b4b' height='100%'>
            <Link _hover={{ textDecoration: 'none' }} href={url || '/'}><BlogGridImage imageSrc={imageSrc} /></Link>
            <Box p={5} textAlign='left'>
                <Link _hover={{ textDecoration: 'none' }} href={url || '/'}><Text fontSize={20} fontWeight={600}>{heading}</Text></Link>
                <Text my={4}>{body}....</Text>
                <Link href={url || '/'} _hover={{ color: 'brand.400' }} textTransform='uppercase'><Flex align='center' gap={2}><Box bg='brand.400' p={1} color='#ffffff'><ChevronRightIcon width={16} /></Box> Read More</Flex></Link>
            </Box>
        </Box>
    );
};

export default BlogGridItem;