import { Box, Container, Image, Link, Text } from '@chakra-ui/react';
import React from 'react';
import { Navigation, Pagination } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import SectionTitle from '../../components/atoms/SectionTitle';
import TextBlock from '../../components/atoms/TextBlock';
import useServices from '../../hooks/useServices';
import { Image as NextImage } from 'next/image';

const TjenesterIconAndName = ({ path }) => {
    const { data, isLoading } = useServices();
    return (
        <Box as='section' pt={16} px={{ base: 5, lg: 0 }}>
            <Container maxW='container.xl' pb={8}>
                <SectionTitle>Alle våre tjenester</SectionTitle>
                <TextBlock>Les mer eller bestill en av våre tjnester</TextBlock>
                <Box>
                    <Swiper
                        className='iconAndName'
                        modules={[Pagination, Navigation]}
                        spaceBetween={30}
                        slidesPerView={4}
                        speed={800}
                        navigation={true}
                        breakpoints={{
                            0: {
                                slidesPerView: 1,
                                spaceBetween: 20,
                            },
                            420: {
                                slidesPerView: 2,
                                spaceBetween: 20,
                            },
                            780: {
                                slidesPerView: 3,
                                spaceBetween: 30,
                            },
                            980: {
                                slidesPerView: 4,
                                spaceBetween: 40,
                            },
                        }}
                    >
                        {
                            data?.map(service =>
                                <SwiperSlide key={service?.id}>
                                    <Link href={`${service?.slug}`} _hover={{ color: 'brand.500' }}><Image as={NextImage} src={`../${service?.imageIcon}`} alt=''></Image>
                                        <Text>{service?.name}</Text></Link>
                                </SwiperSlide>)
                        }
                    </Swiper>
                </Box>
            </Container>
        </Box>
    );
};

export default TjenesterIconAndName;