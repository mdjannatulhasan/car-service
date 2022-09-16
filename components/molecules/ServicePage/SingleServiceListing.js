import { Box, Flex, Grid, GridItem, Image, Link, Text } from '@chakra-ui/react';
import React from 'react';
import OutlineButton from '../../atoms/OutlineButton';
import PrimaryButton from '../../atoms/PrimaryButton';

const SingleServiceListing = ({ imageIcon, title, imgBg, url, desc, path }) => {
    return (
        <Box boxShadow='0px 2px 12px -3px rgba(0, 0, 0, 0.14), 0px 2px 6px -2px rgba(0, 0, 0, 0.05);' p='14px' borderRadius='8px' bg='#F7F7F7'>
            <Grid templateColumns={{ lg: 'repeat(2,1fr)' }} gap='20px'>
                <GridItem position='relative'>
                    <Image src={imgBg?.src} alt='' borderRadius='8px' height='100%' objectFit='cover' maxHeight='300px'></Image>
                    <Box bg='brand.400' p={5} borderRadius={100} width='80px' height='80px' position='absolute' top='50%' left='50%' transform='translate(-50%,-50%)'>
                        <Image src={`${path}${imageIcon}`} alt=''></Image>
                    </Box>
                </GridItem>
                <GridItem>
                    <Text fontSize='22px' fontWeight={500}>{title}</Text>
                    <Text fontSize='14px' fontWeight={300} mt={2} mb={4}>Leave the work to a professional dealer and expect a higher selling price than if you sell privately.Leave the work to a professional dealer and expect a higher selling price than if you sell privately.</Text>
                    <Grid templateColumns='repeat(2,1fr)' gap={2} fontSize='13px'>
                        <GridItem>
                            <Link border='1px solid' borderColor='brand.btn' color='brand.btn' rounded={4} py={1} px={2} display='block' textAlign='center' _hover={{ textDecoration: 'none', bg: 'brand.btn', color: '#ffffff' }}>Les mer</Link>
                        </GridItem>
                        <GridItem>
                            <Link bg='brand.btn' border='1px solid' borderColor='brand.btn' rounded={4} py={1} px={2} color='white' display='block' textAlign='center' _hover={{ textDecoration: 'none', bg: 'transparent', color: 'brand.btn' }}>Bestill Time</Link>
                        </GridItem>
                    </Grid>
                </GridItem>
            </Grid>
        </Box>
    );
};

export default SingleServiceListing;
