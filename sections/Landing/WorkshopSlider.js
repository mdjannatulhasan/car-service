import { Box, Container, Flex, Text } from '@chakra-ui/react';
import axios from 'axios';
import React from 'react';
import { Autoplay, Navigation, Pagination } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import SectionTitle from '../../components/atoms/SectionTitle';
import SingleWorkshopSlider from '../../components/molecules/LandingPage/SingleWorkshopSlider';
import GetServices from '../../hooks/GetServices';

const WorkshopSlider = ({ secTitle, pt, pb }) => {
    const { data, isLoading } = GetServices();
    var featured;
    if (data?.data) {
        featured = data?.data.filter(service => service?.featured !== '')
    }
    return (
        <Box as='section' bg='#FDF1E9' pt={pt || 16} pb={pb || 10}>
            <Container maxW='container.xl'>
                {secTitle && <Box mb={9}>
                    <SectionTitle>{secTitle}</SectionTitle>
                </Box>}
                <Swiper
                    className='newSlider1'
                    modules={[Pagination, Navigation, Autoplay]}
                    spaceBetween={30}
                    slidesPerView={4}
                    breakpoints={{
                        0: {
                            slidesPerView: 1,
                        },
                        420: {
                            slidesPerView: 1,
                        },
                        780: {
                            slidesPerView: 2,
                        },
                        980: {
                            slidesPerView: 4,
                        },
                    }}
                    speed={800}
                    navigation={true}
                >
                    {featured?.map(service => <SwiperSlide key={service?.id}>
                        <SingleWorkshopSlider
                            svg={service?.imageIcon}
                            sliderItemTitle={service?.name}
                            slug={service?.slug}
                            sliderItemText='134 Products'
                            path='../'
                        />
                    </SwiperSlide>)}
                </Swiper>
            </Container>
        </Box>
    );
};

export default WorkshopSlider;