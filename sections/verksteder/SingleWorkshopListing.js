import { Box, Flex, Grid, GridItem, Link, Text } from '@chakra-ui/react';
import { ClockIcon, LocationMarkerIcon, ArrowRightIcon } from '@heroicons/react/solid';
import React from 'react';
import MyMap from '../../components/GoogleMap/MyMap';

const SingleWorkshopListing = ({ workshop }) => {
    return (
        <Box boxShadow='0px 2px 12px -3px rgba(0, 0, 0, 0.14), 0px 2px 6px -2px rgba(0, 0, 0, 0.05);' p='14px' borderRadius='8px' border='1px solid' borderColor='#F7F7F7' _hover={{ borderColor: 'brand.btn' }}>
            <Grid templateColumns={{ base: 'repeat(1,1fr)', lg: 'repeat(3,1fr)' }} rowGap={{ base: '12px', lg: '0' }} columnGap={{ base: '0', lg: '20px' }} alignItems='center'>
                <GridItem borderRadius={8} overflow='hidden' height='100%' width='100%'>
                    <MyMap id={workshop?.id} address={workshop?.location}></MyMap>
                </GridItem>
                <GridItem fontSize={15} color='#000000' colSpan={2} px={{ base: 0, lg: 5 }} py={{ base: 0, lg: 5 }}>
                    <Grid templateColumns={{ base: 'repeat(1,1fr)', lg: 'repeat(3,1fr)' }} fontSize='15px' gap={{ base: 5, lg: 3 }}>
                        <GridItem colSpan={{ lg: 2 }} >
                            <Text fontSize={{ base: 18, lg: '26px' }} fontWeight={500} mb={2} textColor='brand.btn' lineHeight='26px' >{workshop?.secondTitle}</Text>
                            <Link fontSize={{ base: 18, lg: '26px' }} fontWeight={500} href={`/verksteder/${workshop?.slug}`} mb={3} textTransform='uppercase' display='inline-block' wordBreak={{}}>{workshop?.name}</Link>
                            <hr />
                            <Flex gap={3} mt={5} align='center'><Box><LocationMarkerIcon width={22} color='#2B3FFF' /></Box>{workshop?.location}</Flex>
                            <Flex gap={3} mt={3} alignItems='center'><Box><ClockIcon width={22} color='#2B3FFF' /></Box>{workshop?.openingHours}</Flex>

                        </GridItem>
                        <GridItem>
                            <Flex direction={{ base: 'row', lg: 'column' }} height='100%' justify='space-between' align='end'>
                                <Link border='1px solid' borderColor='#58F267' rounded={4} py={1} px={2} display='block' textAlign='center' _hover={{ textDecoration: 'none', bg: '#58F267', color: '#000000' }} href={`tel:${workshop?.mobile}`} minWidth='130px'>Ring Oss</Link>
                                <Link href={`/verksteder/${workshop?.slug}`} borderBottom='1px solid' borderColor='brand.btn2' py={1} px={2} color='brand.btn2' display='block' textAlign='center' _hover={{ textDecoration: 'none', bg: 'transparent', color: 'brand.btn', borderColor: 'brand.btn' }}><Flex gap={2}>Til verksted <ArrowRightIcon width='16px' /></Flex></Link>
                            </Flex>
                        </GridItem>
                    </Grid>
                </GridItem>
            </Grid>
        </Box>
    );
};

export default SingleWorkshopListing;