import { Box, Container } from '@chakra-ui/react';
import React from 'react';
import { Navigation } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import SectionTitle from '../../components/atoms/SectionTitle';
import TextBlock from '../../components/atoms/TextBlock';
import SingleSlideAllService from '../../components/molecules/LandingPage/SingleSlideAllService';
import PrimaryButton from '../../components/atoms/PrimaryButton';
import GetServices from '../../hooks/GetServices';
import TextPrimary from '../../components/atoms/TextPrimary';

const AllServicesSlider = ({ path }) => {
    const { data, isLoading } = GetServices();
    return (
        <Box as='section' pt={16} pb={12} px={{ base: 5, lg: 0 }}>
            <Container maxW='container.2xl' pb={8} textAlign='center'>
                <SectionTitle>Utvalgte <TextPrimary>tjenester</TextPrimary></SectionTitle>
                <TextBlock>Les mer eller bestill en av våre tjnester</TextBlock>
                <Box>
                    <Swiper
                        className='allServiceSlider'
                        modules={[Navigation]}
                        spaceBetween={30}
                        slidesPerView={4}
                        speed={800}
                        navigation={true}
                        pagination={{
                            clickable: true,
                        }}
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
                            isLoading || data?.data.map(service => <SwiperSlide key={service?.id}>
                                <SingleSlideAllService
                                    percent='10%'
                                    imageIcon={service?.imageIcon}
                                    sliderTitle={service?.name}
                                    buttonTitle='Les Mer'
                                    text='Leave the work to a professional dealer and expect a higher selling price than if you sell privately'
                                    url={`/tjenester/${service?.slug}`}
                                    path={path}
                                />
                            </SwiperSlide>)
                        }
                    </Swiper>
                </Box>
                <Box mt={10}>
                    <PrimaryButton>Alle Tjenester</PrimaryButton>
                </Box>
            </Container>
        </Box>
    );
};

export default AllServicesSlider;