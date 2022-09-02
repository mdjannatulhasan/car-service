import { Container } from '@chakra-ui/react'
import Head from 'next/head'
import { Autoplay, Pagination } from 'swiper'
import { Swiper, SwiperSlide } from 'swiper/react'
import FrontendFooter from '../sections/Common/FrontendFooter'
import FrontendHeader from '../sections/Common/FrontendHeader'
import AllServicesSlider from '../sections/Landing/AllServicesSlider'
import BlogSection from '../sections/Landing/BlogSection'
import BrandService from '../sections/Landing/BrandService'
import FAQSection from '../sections/Landing/FAQSection'
import FormSection from '../sections/Landing/FormSection'
import LandingHeroSlide from '../sections/Landing/LandingHeroSlide'
import LandingIcons from '../sections/Landing/LandingIcons'
import LoanSection from '../sections/Landing/LoanSection'
import ReviewSection from '../sections/Landing/ReviewSection'
import WorkshopSlider from '../sections/Landing/WorkshopSlider'
import fixbilBaby from './../images/fixbil-baby.jpeg'

export default function Home() {
    return (
        <>
            <Head>
                <title>Fixbil</title>
            </Head>
            <FrontendHeader />
            <Container maxW='container.2xl' pb={20}>
                <Swiper className='newSlider' modules={[Pagination, Autoplay]} spaceBetween={50} slidesPerView={1} pagination={{ clickable: true }} loop={true} speed={800} autoplay={{
                    delay: 6000,
                    disableOnInteraction: false
                }}>
                    <SwiperSlide>
                        <LandingHeroSlide
                            image={fixbilBaby?.src}
                            title='Foretrukket Bilverksted i Bergen, Sotra, Askøy & Alver'
                            text='Fixbil tilbyr verkstedstjenester til konkurransedyktige priser. Våre bilverksteder i Bergen og omegn utfører reperasjoner og service på alle bilmerker. Om du fremdeles har nybilgaranti på bilen din, så blir den ivaretatt hos oss.'
                            buttonTitle='Bestil time'
                        />
                    </SwiperSlide>
                    <SwiperSlide>
                        <LandingHeroSlide
                            image={fixbilBaby?.src}
                            title='Foretrukket Bilverksted i Bergen, Sotra, Askøy & Alver'
                            text='Fixbil tilbyr verkstedstjenester til konkurransedyktige priser. Våre bilverksteder i Bergen og omegn utfører reperasjoner og service på alle bilmerker. Om du fremdeles har nybilgaranti på bilen din, så blir den ivaretatt hos oss.'
                            buttonTitle='Bestil time'
                        />
                    </SwiperSlide>
                    <SwiperSlide>
                        <LandingHeroSlide
                            image={fixbilBaby?.src}
                            title='Foretrukket Bilverksted i Bergen, Sotra, Askøy & Alver'
                            text='Fixbil tilbyr verkstedstjenester til konkurransedyktige priser. Våre bilverksteder i Bergen og omegn utfører reperasjoner og service på alle bilmerker. Om du fremdeles har nybilgaranti på bilen din, så blir den ivaretatt hos oss.'
                            buttonTitle='Bestil time'
                        />
                    </SwiperSlide>
                </Swiper>
            </Container>
            <WorkshopSlider></WorkshopSlider>
            <LandingIcons />
            <LoanSection />
            <AllServicesSlider />
            <BrandService />
            <ReviewSection />
            <BlogSection />
            <FormSection />
            <FAQSection />
            <FrontendFooter />
        </>
    )
}
