import { Box, Flex, Grid, GridItem, Link, Text } from '@chakra-ui/react';
import { ClockIcon, LocationMarkerIcon } from '@heroicons/react/solid';
import React from 'react';
import MyMap from '../../components/GoogleMap/MyMap';

const SingleWorkshopListing = ({ workshop }) => {
    return (
        <Box boxShadow='0px 2px 12px -3px rgba(0, 0, 0, 0.14), 0px 2px 6px -2px rgba(0, 0, 0, 0.05);' p='14px' borderRadius='8px'>
            <Grid templateColumns='repeat(2,1fr)' gap='20px'>
                <GridItem borderRadius={8} overflow='hidden'>
                    <MyMap id={workshop?.id} address={workshop?.location}></MyMap>
                </GridItem>
                <GridItem fontSize={15}>
                    <Link fontSize='22px' fontWeight={500} color='brand.400' href={`/verksteder/${workshop?.slug}`}>{workshop?.name}</Link>
                    <Flex align='flex-start' gap={3} mt={3}><Box mt={1} color='brand.btn'><LocationMarkerIcon width={22} /></Box>{workshop?.location}</Flex>
                    <Flex align='flex-start' gap={3} mt={3}><Box mt={1} color='brand.btn'><ClockIcon width={22} /></Box>{workshop?.openingHours}</Flex>
                    <Grid templateColumns='repeat(2,1fr)' gap={3} fontSize='13px' mt={5}>
                        <GridItem>
                            <Link border='1px solid' borderColor='#58F267' color='#000000' rounded={4} py={1} px={2} display='block' textAlign='center' _hover={{ textDecoration: 'none', bg: '#58F267', color: '#000000' }} href={`tel:${workshop?.mobile}`}>Ring Oss</Link>
                        </GridItem>
                        <GridItem>
                            <Link href='/bestill-time' bg='brand.btn' border='1px solid' borderColor='brand.btn' rounded={4} py={1} px={2} color='white' display='block' textAlign='center' _hover={{ textDecoration: 'none', bg: 'transparent', color: 'brand.btn' }}>Bestill Time</Link>
                        </GridItem>
                    </Grid>
                </GridItem>
            </Grid>
        </Box>
    );
};

export default SingleWorkshopListing;