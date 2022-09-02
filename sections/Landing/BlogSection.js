import { Box, Container, Divider, Grid, GridItem, Heading, Image, Text, VStack } from '@chakra-ui/react';
import React from 'react';
import SectionTitle from '../../components/atoms/SectionTitle';
import tesla from './../../images/tesla.jpeg'
import girl from './../../images/placeholder-girl.png'
import men from './../../images/placeholder-men.png'
import PrimaryButton from '../../components/atoms/PrimaryButton';
const BlogSection = () => {
    return (
        <Box bg='brand.200' py={16}>
            <Container maxW='container.xl'>
                <SectionTitle>Latest Blog</SectionTitle>
                <Grid templateColumns={{ lg: 'repeat(2, 1fr)' }} gap={16} mt={14}>
                    <GridItem rowSpan={2} className='singleBlog'>
                        <Box className='imgWrapper'><Image src={tesla?.src} alt='' /></Box>
                        <VStack className='blogItemBody' align='flex-start' mt={8} spacing={10}>
                            <Heading fontSize={30} maxW={{ lg: '400px' }}>
                                Autorisert Tesla verksted på Laksevåg
                            </Heading>
                            <Text fontSize={18}>På Laksevåg finner du et av Tesla sine autoriserte verksteder</Text>
                            <Text color='linkText.400' fontWeight={700} textTransform='uppercase' fontSize={18}>15 May 2022</Text>
                            <Box className='hoverableBorder' width={180} borderColor='linkText.400' borderWidth='1px' borderStyle='solid' />
                        </VStack>
                    </GridItem>
                    <GridItem>
                        <Grid gap={12}>
                            <GridItem className='singleBlog'>
                                <Grid templateColumns={{ lg: 'repeat(2, 1fr)' }} gap={8}>
                                    <GridItem className='imgWrapper'>
                                        <Image src={girl?.src} alt='' minH='332px' height='100%' objectFit='cover' />
                                    </GridItem>
                                    <GridItem pb={6}>
                                        <VStack className='blogItemBody' align='flex-start' spacing={14}>
                                            <Box className='hoverableBorder' width={180} borderColor='linkText.400' borderWidth='1px' borderStyle='solid' />
                                            <Heading fontSize={24} maxW={{ lg: '70%' }}>
                                                Next year: one ultricies sad lorem condimentum phare
                                            </Heading>
                                            <Text color='linkText.400' fontSize={15} fontWeight={700} textTransform='uppercase'>15 May 2022</Text>
                                        </VStack>
                                    </GridItem>
                                </Grid>
                            </GridItem>
                            <GridItem className='singleBlog'>
                                <Grid templateColumns={{ lg: 'repeat(2, 1fr)' }} gap={8}>
                                    <GridItem className='imgWrapper'>
                                        <Image src={men?.src} alt='' />
                                    </GridItem>
                                    <GridItem pb={6}>
                                        <VStack className='blogItemBody' align='flex-start' spacing={14}>
                                            <Box className='hoverableBorder' width={180} borderColor='linkText.400' borderWidth='1px' borderStyle='solid' />
                                            <Heading fontSize={24} maxW={{ lg: '70%' }}>
                                                New: gravida tortor finibus massa convallis
                                            </Heading>
                                            <Text color='linkText.400' fontSize={15} fontWeight={700} textTransform='uppercase'>15 May 2022</Text>
                                        </VStack>
                                    </GridItem>
                                </Grid>
                            </GridItem>
                        </Grid>
                    </GridItem>
                </Grid>
                <Box mt={{ base: 8, lg: 2 }}>
                    <PrimaryButton>Show More</PrimaryButton>
                </Box>
            </Container>
        </Box>
    );
};

export default BlogSection;