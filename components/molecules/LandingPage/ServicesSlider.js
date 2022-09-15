import React from 'react';
import { Navigation } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import SingleSlideAllService from './SingleSlideAllService';
import SingleWorkshopSlider from './SingleWorkshopSlider';

const ServicesSlider = ({ data, isLoading, path, imgWithBg }) => {
    return (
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
                        buttonTitle='Les mer'
                        text={service?.shortDescription}
                        url={`${service?.slug}`}
                        tel={service?.mobile}
                        path={path}
                        linkName={service?.linkName}
                        imgWithBg={imgWithBg}
                    />
                </SwiperSlide>)
            }
        </Swiper>
    );
};

export default ServicesSlider;