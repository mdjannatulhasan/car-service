import { Grid, GridItem, Hide, Show } from '@chakra-ui/react';
import React from 'react';
import { Autoplay, Navigation } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import SectionTitle from '../../components/atoms/SectionTitle';
import BlogGridItem from '../../components/molecules/Blog/BlogGridItem';
import blog1 from './.././../images/Blog1.png'
import blog2 from './.././../images/Blog2.png'
import blog3 from './.././../images/Blog3.png'

const ThreeBlogItems = ({ title }) => {
    return (
        <>
            {title || <SectionTitle>{'Flere artikler'}</SectionTitle>}
            <Hide below='md'>
                <Grid templateColumns={{ lg: 'repeat(3,1fr)' }} gap={8} pt={12}>
                    <GridItem><BlogGridItem imageSrc={blog1} heading='Alt du må vite om dekkskift' body='Det er ikke alltid like enkelt å vite når du må skifte dekk. Følger du ikke med kan det fort bli farlig og dyrt. Her er en kjapp oversikt over når og' url='/artikler/dekkskift-bergen' /></GridItem>
                    <GridItem><BlogGridItem imageSrc={blog2} heading='7 ting du kan fikse selv før EU-kontrollen' body='Moderne biler er veldig tekniske og kan regnes for å være rullende datamaskiner. Derfor kreves det teknisk spesialkompetanse for å utbedre' url='/artikler/eu-kontroll-bergen' /></GridItem>
                    <GridItem><BlogGridItem imageSrc={blog3} heading='Dette stryker 3 av 10 biler av på EU-kontroll' body='Om lag 30 prosent av norske biler har feil med lysene når de kommer til EU-kontroll, viser nye tall. Halvparten av feilene gjelder bilens hovedlys.' url='/artikler/sjekk-eu-kontroll' /></GridItem>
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

                    <SwiperSlide>
                        <BlogGridItem imageSrc={blog1} heading='Alt du må vite om dekkskift' body='Det er ikke alltid like enkelt å vite når du må skifte dekk. Følger du ikke med kan det fort bli farlig og dyrt. Her er en kjapp oversikt over når og' url='/artikler/dekkskift-bergen' />
                    </SwiperSlide>
                    <SwiperSlide>
                        <BlogGridItem imageSrc={blog2} heading='7 ting du kan fikse selv før EU-kontrollen' body='Moderne biler er veldig tekniske og kan regnes for å være rullende datamaskiner. Derfor kreves det teknisk spesialkompetanse for å utbedre' url='/artikler/eu-kontroll-bergen' />
                    </SwiperSlide>
                    <SwiperSlide>
                        <BlogGridItem imageSrc={blog3} heading='Dette stryker 3 av 10 biler av på EU-kontroll' body='Om lag 30 prosent av norske biler har feil med lysene når de kommer til EU-kontroll, viser nye tall. Halvparten av feilene gjelder bilens hovedlys.' url='/artikler/sjekk-eu-kontroll' />
                    </SwiperSlide>

                </Swiper>
            </Show>
        </>
    );
};

export default ThreeBlogItems;