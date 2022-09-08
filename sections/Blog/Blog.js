import { ChevronRightIcon } from '@chakra-ui/icons';
import { Box, Container, Flex, Grid, GridItem } from '@chakra-ui/react';
import React from 'react';
import BlogGridItem from '../../components/molecules/Blog/BlogGridItem';
import blogImg from './../../images/blogg.png'

const Blog = () => {
    return (
        <Box pt={16} borderRadius={8}>
            <Container maxW='container.2xl'>
                <Grid templateColumns={{ lg: 'repeat(3,1fr)' }} gap={8}>
                    <GridItem><BlogGridItem imageSrc={blogImg} /></GridItem>
                    <GridItem><BlogGridItem imageSrc={blogImg} /></GridItem>
                    <GridItem><BlogGridItem imageSrc={blogImg} /></GridItem>
                    <GridItem><BlogGridItem imageSrc={blogImg} /></GridItem>
                    <GridItem><BlogGridItem imageSrc={blogImg} /></GridItem>
                    <GridItem><BlogGridItem imageSrc={blogImg} /></GridItem>
                    <GridItem><BlogGridItem imageSrc={blogImg} /></GridItem>
                    <GridItem><BlogGridItem imageSrc={blogImg} /></GridItem>
                    <GridItem><BlogGridItem imageSrc={blogImg} /></GridItem>
                </Grid>
                <Flex mt={8} gap={3}>
                    <Box className='paginationBlog'><Box position='relative' zIndex={4}>1</Box></Box>
                    <Box className='paginationBlog'><Box position='relative' zIndex={4}>2</Box></Box>
                    <Box className='paginationBlog'><Box position='relative' zIndex={4}>3</Box></Box>
                    <Box className='paginationBlog'><Flex as='span' position='relative' zIndex={4}><ChevronRightIcon width='40px' /></Flex></Box>
                </Flex>
            </Container>
        </Box>
    );
};

export default Blog;