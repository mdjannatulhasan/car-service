import React from 'react';
import { Navigation } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import SingleSlideAllService from './SingleSlideAllService';
import SingleWorkshopSliderNew from './SingleWorkshopSlideNew';
import SingleWorkshopSlider from './SingleWorkshopSlider';

const WorkshopSlider = ({ workshopData, isLoading, path, roundedBg }) => {
    return (
        <Swiper
            className='allServiceSlider workshop'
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

            {
                isLoading || workshopData?.data.map(service => <SwiperSlide key={service?.id}>
                    <SingleWorkshopSliderNew
                        percent='10%'
                        imageIcon={service?.imageIcon}
                        sliderTitle={service?.name}
                        buttonTitle='Les mer'
                        text='Leave the work to a professional dealer and expect a higher selling price than if you sell privately'
                        url={`/verksteder/${service?.slug}`}
                        tel={service?.mobile}
                        path={path}
                        roundedBg={roundedBg}
                    />
                </SwiperSlide>)
            }
        </Swiper>
    );
};

export default WorkshopSlider;