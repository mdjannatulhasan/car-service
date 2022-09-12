import { Box, Container, Grid, GridItem, Hide, Show, Text } from '@chakra-ui/react';
import React from 'react';
import { Autoplay, Navigation, Pagination } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import SectionTitle from '../../components/atoms/SectionTitle';
import TextPrimary from '../../components/atoms/TextPrimary';
import TestimonialColumn from '../../components/molecules/LandingPage/TestimonialColumn';
import GetTestimonial from '../../hooks/GetTestimonials';
import image1 from './../../images/ProfileImg.png'
import TestimonialCard from './../../components/molecules/LandingPage/TestimonialCard'

const Testimonial = () => {
    const { testimonialData, testimonialLoading } = GetTestimonial();
    if (testimonialLoading) {
        return 'Loading......'
    }
    let testimonials = testimonialData?.data;
    return (
        <Box as='section' py={16}>
            <Container maxW='container.2xl'>
                <SectionTitle textAlign='center'>Fornøyde <TextPrimary>kunder</TextPrimary></SectionTitle>
                <Hide below='md'>
                    <Grid templateColumns={{ sm: 'repeat(2,1fr)', lg: 'repeat(4,1fr)' }} gap={5} mt={8}>
                        <TestimonialColumn
                            mb={5}
                            name={testimonials[0]?.name}
                            review={testimonials[0]?.review}
                            name2={testimonials[1]?.name}
                            review2={testimonials[1]?.review}
                        />
                        <TestimonialColumn
                            mt={7}
                            mb={5}
                            name={testimonials[2]?.name}
                            review={testimonials[2]?.review}
                            name2={testimonials[3]?.name}
                            review2={testimonials[3]?.review}
                        />
                        <TestimonialColumn
                            mb={5}
                            name={testimonials[4]?.name}
                            review={testimonials[4]?.review}
                            name2={testimonials[5]?.name}
                            review2={testimonials[5]?.review}
                        />
                        <TestimonialColumn
                            mt={7}
                            mb={5}
                            name={testimonials[6]?.name}
                            review={testimonials[6]?.review}
                            name2={testimonials[7]?.name}
                            review2={testimonials[7]?.review}
                        />
                    </Grid>
                </Hide>
                <Show below='md'>
                    <Swiper
                        className='allServiceSlider'
                        modules={[Navigation, Autoplay]}
                        spaceBetween={30}
                        slidesPerView={4}
                        speed={800}
                        navigation={true}
                        autoplay
                        pagination={{
                            clickable: true,
                        }}
                        breakpoints={{
                            0: {
                                slidesPerView: 1,
                                spaceBetween: 20,
                            },
                            420: {
                                slidesPerView: 1,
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

                        {testimonials.map(testimony => <SwiperSlide key={testimony?.id}>
                            <TestimonialCard
                                name={testimony?.name}
                                review={testimony?.review}
                            />
                        </SwiperSlide>)
                        }

                    </Swiper>
                </Show>
            </Container>
        </Box>
    );
};

export default Testimonial;