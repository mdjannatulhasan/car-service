import { Box, Container, Flex, Image, Link, Text, VStack } from '@chakra-ui/react';
import { CheckCircleIcon } from '@heroicons/react/solid';
import Head from 'next/head';
import React from 'react';
import HeroTitle from '../../components/atoms/HeroTitle';
import { getServices } from '../../hooks/useServices';
import { getWorkshops } from '../../hooks/useWorkshops';
import FrontendFooter from '../../sections/Common/FrontendFooter';
import FrontendHeader from '../../sections/Common/FrontendHeader';
import herobg from './.././../images/hero.png'
import fb from './.././../images/fb.png'
import { Image as NextImage } from 'next/image';

const index = ({ services, workshops }) => {
    const thisWorkshop = {
        location: 'Fanavegen 15, 5221 Nesttun',
        mail: 'post@fixbil.no',
        mobile: '06066',
        openingHours: 'Mandag til Fredag 08:00 - 16:00',
    }
    return (
        <>
            <Head>
                <link rel="shortcut icon" href='./../favicon.svg' />
                <title>Fixbil - Kontakt oss</title>
            </Head>
            <FrontendHeader services={services} />
            <Box as='section' bg={`linear-gradient(rgba(0,0,0,.4),rgba(0,0,0,.4)),url(${herobg.src})`} bgSize='cover' mt={14}>
                <Container maxW='container.2xl' py={{ base: 16, lg: 104 }}>
                    <VStack color='white' textAlign='center' spacing={12}>
                        <HeroTitle>
                            Bestill Time
                        </HeroTitle>
                    </VStack>
                </Container>
            </Box>

            <Box>
                <Container maxW='container.2xl' py={{ base: 16, lg: 16 }} color='#262125'>
                    <Flex justify='center' align='center' direction='column'>
                        <CheckCircleIcon width='100px' color='#FF9554'></CheckCircleIcon>
                        <Text fontSize={{ base: '24px', lg: '30px' }} maxW='800px' textAlign='center'>
                            Takk for din bestilling.
                        </Text>
                        <Text fontSize='18px' color='#4B4B4B' mt={2}>Vi kontakter deg ganske snart for å bekrefte bestillingen din.</Text>
                        <Link href='/' mt={16}>
                            <Flex align='center' gap={3}>
                                <Image as={NextImage} src={fb.src} alt='' width='40px'></Image>
                                <Text>Følg oss på facebook</Text>
                            </Flex>
                        </Link>
                    </Flex>
                </Container>
            </Box>

            <FrontendFooter services={services} workshops={workshops} />
        </>
    );
};

export default index;
export async function getServerSideProps(context) {
    const services = await getServices();
    const workshops = await getWorkshops();
    return {
        props: { services, workshops },
    }
}