import { EmailIcon } from '@chakra-ui/icons';
import { Box, Container, Grid, GridItem, HStack, Link, Text, VStack } from '@chakra-ui/react';
import { LocationMarkerIcon, MapIcon, PhoneIcon } from '@heroicons/react/solid';
import React from 'react';
import SectionTitle from '../../components/atoms/SectionTitle';
import TextPrimary from '../../components/atoms/TextPrimary';
import ContactForm from '../../components/molecules/verksteder/ContactForm';

const Kontakt = ({ workshop, pt }) => {
    return (
        <Box as='section' pb={16} pt={pt || 0}>
            <Container maxW='container.2xl' >
                <Grid templateColumns={{ lg: 'repeat(3,1fr)' }} bg='#F7F7F7' borderRadius={8} overflow='hidden'>
                    <GridItem bg='brand.400' color='white' px={8} py={9}>
                        <Text fontSize='30px' fontWeight='600'>Let’s contact with us</Text>
                        <Text fontSize='20px' my={5}>Once you fill out this form, we will contact you within 24 hours and discuss further about your problem & solution</Text>
                        <VStack align='flex-start'>
                            <HStack align='flex-start'><Box as='span' mt={1}><LocationMarkerIcon width={26} /></Box><Text fontSize={18}>{workshop?.location}</Text></HStack>
                            <HStack align='flex-start'><Box as='span'><EmailIcon width={26} /></Box><Link href={`mailto:${workshop?.mail}`}><Text fontSize={18}>{workshop?.mail}</Text></Link></HStack>
                            <HStack align='flex-start'><Box as='span'><PhoneIcon width={26} /></Box><Link href={`tel:${workshop?.mobile}`}><Text fontSize={18}>{workshop?.mobile}</Text></Link></HStack>
                        </VStack>
                    </GridItem>
                    <GridItem px={8} py={9} colSpan={2}>
                        <Text fontSize='30px' fontWeight='600' mb={6}>Contact <>Us</></Text>
                        <ContactForm></ContactForm>
                    </GridItem>
                </Grid>
            </Container>
        </Box>
    );
};

export default Kontakt;