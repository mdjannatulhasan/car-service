import { EmailIcon, PhoneIcon } from '@chakra-ui/icons';
import { Box, Container, Flex, Grid, GridItem, Link, Text } from '@chakra-ui/react';
import { ClockIcon, LocationMarkerIcon } from '@heroicons/react/solid';
import React from 'react';

const InfoSec = ({ workshop, pt, pb, hidden }) => {
    return (
        <Box as='section' pt={pt || 16} pb={pb} display={{ base: hidden || 'block', lg: 'block' }}>
            <Container maxW={'container.2xl'} >
                <Box background={`linear-gradient(180deg, #FF9355 0%, #FF9F4E 61.78%)`} mx='auto' borderRadius={8}>
                    <Grid templateColumns={{ sm: 'repeat(2,1fr)', lg: 'repeat(4,1fr)' }} color='#ffffff' fontSize={18} alignItems='center' >
                        <GridItem borderRight='1px solid #ffffff50' borderBottom={{ sm: '1px solid #ffffff50', lg: '1px solid transparent' }} p={5} height='100%'>
                            <Flex align='center' gap={3} height='100%'>
                                <Box><LocationMarkerIcon width={30} /></Box>
                                <Box>
                                    <Text fontSize={18}>{workshop?.location}</Text>
                                </Box>
                            </Flex>
                        </GridItem>
                        <GridItem borderRight='1px solid #ffffff50' borderBottom={{ sm: '1px solid #ffffff50', lg: '1px solid transparent' }} p={5} height='100%'>
                            <Flex align='center' gap={3} height='100%'>
                                <Box><EmailIcon width={30} /></Box>
                                <Box>
                                    <Text fontSize={18}><Link href={`mailto:${workshop?.mail}`}>{workshop?.mail}</Link></Text>
                                </Box>
                            </Flex>
                        </GridItem>
                        <GridItem borderRight='1px solid #ffffff50' p={5} height='100%'>
                            <Flex align='center' gap={3} justify='' height='100%'>
                                <Box><PhoneIcon width={30} /></Box>
                                <Box>
                                    <Text fontSize={18}><Link href={`tel:${workshop?.mobile}`}>{workshop?.mobile}</Link></Text>
                                </Box>
                            </Flex>
                        </GridItem>
                        <GridItem borderRight='1px solid #ffffff50' p={5} height='100%'>
                            <Flex align='center' gap={3} height='100%'>
                                <Box><ClockIcon width={30} /></Box>
                                <Box>
                                    <Text fontSize={18}>{workshop?.openingHours}</Text>
                                </Box>
                            </Flex>
                        </GridItem>
                    </Grid>

                </Box>
            </Container>
        </Box>
    );
};

export default InfoSec;