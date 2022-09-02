import { Box, Container, Flex, Grid, GridItem, Text } from '@chakra-ui/react';
import { MapIcon, PhoneIcon } from '@heroicons/react/solid';
import React from 'react';
import IconWithBgColor from '../../components/atoms/IconWithBgColor';
import SectionSubTitle from '../../components/atoms/SectionSubTitle';
import SectionTitle from '../../components/atoms/SectionTitle';
import ContactForm from '../../components/molecules/verksteder/ContactForm';
import IconBlock from '../../components/molecules/verksteder/IconBlock';

const ContactFormSection = () => {
    return (
        <Box as='section' bg='brand.200' pt={16} pb={0}>
            <Container maxW='container.xl'>
                <Box p={16} bg='white' zIndex={60} position='relative'>
                    <Grid templateColumns={{ lg: 'repeat(2,1fr)' }} gap={10}>
                        <GridItem>
                            <Flex direction='column' justify='space-between' height='100%'>
                                <Box>
                                    <SectionSubTitle text='FEEL FREE TO' coloredText='CONTACT US' fontSize={16} />
                                    <SectionTitle baseFont={30} fontLg={36}>
                                        See what this extension tool looks like
                                    </SectionTitle>
                                </Box>
                                <Grid templateColumns={{ lg: 'repeat(2,1fr)' }} gap={{ base: 8, lg: 0 }} mt={16} color='sectionText.700'>
                                    <GridItem>
                                        <IconBlock icon={< MapIcon width='25px' />} title='Address'>
                                            <Text mt={1}>1686, Geraldine Lane</Text>
                                            <Text mt={1}>New York, NY 10013</Text>
                                        </IconBlock>
                                    </GridItem>
                                    <GridItem>
                                        <IconBlock icon={< PhoneIcon width='25px' />} title='Contact us'>
                                            <Text mt={1}>hello@wireframes.org</Text>
                                            <Text mt={1}>+7-843-672-431</Text>
                                        </IconBlock>
                                    </GridItem>
                                </Grid>
                            </Flex>
                        </GridItem>
                        <GridItem>
                            <ContactForm></ContactForm>
                        </GridItem>
                    </Grid>
                </Box>
            </Container>
        </Box>
    );
};

export default ContactFormSection;