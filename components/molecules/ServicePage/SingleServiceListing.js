import { Box, Flex, Grid, GridItem, Image, Link, Text } from '@chakra-ui/react';
import { ArrowRightIcon } from '@heroicons/react/solid';
import React from 'react';
import OutlineButton from '../../atoms/OutlineButton';
import PrimaryButton from '../../atoms/PrimaryButton';

const SingleServiceListing = ({ imageIcon, title, imgBg, url, desc, path }) => {
    return (
        <Box boxShadow='0px 2px 12px -3px rgba(0, 0, 0, 0.14), 0px 2px 6px -2px rgba(0, 0, 0, 0.05);' p='14px' borderRadius='8px' bg='white' border='1px solid' borderColor='brand.btn'>
            <Grid templateColumns={{ lg: 'repeat(2,1fr)' }} gap={{ base: '10px', lg: '20px' }}>
                <GridItem position='relative' minH='150px'>
                    {/* <Image src={imgBg?.src} alt='' borderRadius='8px' height='100%' objectFit='cover' maxHeight='300px'></Image> */}
                    <Flex bg='#ffffff' p={7} borderRadius={100} width='120px' height='120px' position='absolute' top='50%' left='50%' transform='translate(-50%,-50%)' boxShadow='1px 4px 10px rgba(0, 0, 0, 0.15)'>
                        <Image src={`${path}${imageIcon}`} alt=''></Image>
                    </Flex>
                </GridItem>
                <GridItem textAlign={{ base: 'center', lg: 'left' }}>
                    <Text fontSize='22px' fontWeight={500}>{title}</Text>
                    <Text fontSize='14px' fontWeight={300} mt={2} mb={4}>{desc}...</Text>
                    <Grid templateColumns='repeat(2,1fr)' gap={2} fontSize='13px' alignItems='center'>
                        <GridItem>
                            <Link border='1px solid' borderColor='brand.btn' color='brand.btn' rounded={4} py={1} px={2} display='block' textAlign='center' _hover={{ textDecoration: 'none', bg: 'brand.btn', color: '#ffffff' }} href={`${url}`}>Les mer</Link>
                        </GridItem>
                        <GridItem textAlign='center'>
                            <Link color='brand.btn2' textAlign='center' _hover={{ textDecoration: 'none', }} href='/bestill-time'><Flex gap={1} display='inline-flex' pb={'1px'} mb='3px' align='center' borderBottom='1px solid' borderBottomColor='brand.btn2'>Bestill Time<ArrowRightIcon width='14px' /></Flex></Link>
                        </GridItem>
                    </Grid>
                </GridItem>
            </Grid>
        </Box>
    );
};

export default SingleServiceListing;
