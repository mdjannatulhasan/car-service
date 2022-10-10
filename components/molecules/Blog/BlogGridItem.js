import { Box, Flex, Link, Text } from '@chakra-ui/react';
import { ChevronRightIcon } from '@heroicons/react/solid';
import React from 'react';
import BlogGridImage from '../../atoms/BlogGridImage';

const BlogGridItem = ({ imageSrc, url }) => {
    return (
        <Box bg='#F7F7F7' borderRadius={8} color='#4b4b4b'>
            <BlogGridImage imageSrc={imageSrc} />
            <Box p={5} textAlign='left'>
                <Text fontSize={20} fontWeight={600}>HOW TO PROTECT THE INTER OF YOUR CAR</Text>
                <Text my={4}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Venenatis lectus ut sed et fproin nec. Praesent lobortis. Lorem ipsum dolor sit amet, consectetur adipiscing elit....</Text>
                <Link href={url} _hover={{ color: 'brand.400' }} textTransform='uppercase'><Flex align='center' gap={2}><Box bg='brand.400' p={1} color='#ffffff'><ChevronRightIcon width={16} /></Box> Read More</Flex></Link>
            </Box>
        </Box>
    );
};

export default BlogGridItem;