import { Box, Container, Flex, Grid, GridItem, Text } from '@chakra-ui/react'
import Head from 'next/head'
import HeroTitle from '../components/atoms/HeroTitle'
import TextBlock from '../components/atoms/TextBlock'
import FrontendHeader from '../sections/Common/FrontendHeader'
import herobg from './../images/hero.png'
import newBg from './../images/wide.jpg'
import FinancialFixbil from '../sections/Landing/FinancialFixbil'
import FrontendFooter from '../sections/Common/FrontendFooter'
import Testimonial from '../sections/Landing/Testimonial'
import BrandService from '../sections/Landing/BrandService'
import FAQSection from '../sections/Landing/FAQSection'
import FeaturedServices from '../sections/Landing/FeaturedServices'
import NewAboutUs from '../sections/Landing/NewAboutUs'
import OutlineButton from '../components/atoms/OutlineButton'
import { getServices } from '../hooks/useServices'
import { getWorkshops } from '../hooks/useWorkshops'
import { getTestimonials } from '../hooks/useTestimonials'
import { getFeaturedServices } from '../hooks/useFeaturedServices'
import SectionTitle from '../components/atoms/SectionTitle'
import HeroFormNew from '../sections/Common/HeroFormNew'
import PrimaryButton from '../components/atoms/PrimaryButton'
import TextPrimary from '../components/atoms/TextPrimary'
import blogImg from './../images/blogg.png'
import BlogGridItem from '../components/molecules/Blog/BlogGridItem'
import ThreeBlogItems from '../sections/Landing/ThreeBlogItems'
import Script from 'next/script'

export default function Home({ services, workshops, testimonials, featuredServices }) {
    return (
        <>
            <Head>
                <title>Fixbil - Foretrukket Bilverksted i Bergen, Sotra, Askøy</title>
                <meta name="description" content="Fixbil, Foretrukket Bilverksted i Bergen, Sotra, Askøy &amp; Alver beholder du ny bilgaranti. Vi har også svært konkurransedyktige priser på alle tjenester."></meta>
                <meta property="og:type" content="website" />
                <meta property="og:title" content="Fixbil - Foretrukket Bilverksted i Bergen, Sotra, Askøy" />
                <meta property="og:site_name" content="Fixbil"></meta>
                <meta property="og:url" content="https://fixbil.no/"></meta>
                <meta property="og:description" content="Fixbil, Foretrukket Bilverksted i Bergen, Sotra, Askøy &amp; Alver beholder du ny bilgaranti. Vi har også svært konkurransedyktige priser på alle tjenester."></meta>
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Fixbil - Foretrukket Bilverksted i Bergen, Sotra, Askøy" />
                <meta name="twitter:description" content="Fixbil, Foretrukket Bilverksted i Bergen, Sotra, Askøy &amp; Alver beholder du ny bilgaranti. Vi har også svært konkurransedyktige priser på alle tjenester." />
                <link rel="canonical" href="https://fixbil.no/"></link>
            </Head>
            <FrontendHeader services={services} />
            <Box as='section' bg={`linear-gradient(rgba(0,0,0,.4),rgba(0,0,0,.4)),url(${herobg.src})`} bgSize='cover' mt={12} mb='100px'>
                <Container maxW='container.2xl' pt={{ base: 16, lg: 104 }}>
                    <Box color='white' textAlign='center'>
                        <HeroTitle>
                            <>Foretrukket verksted</><br />
                            i Bergen, Sotra, Askøy & Alver
                        </HeroTitle>
                        <Box maxW='450px' fontWeight={500} mx='auto'>
                            <TextBlock color='white'>
                                Våre bilverksteder i Bergen og omegn utfører reperasjoner og service på alle bilmerker. Om du fremdeles har nybilgaranti på bilen din, så blir den ivaretatt hos oss.
                            </TextBlock>
                        </Box>
                        <Flex minW='200px' mb={{ base: 5, lg: 10 }} justify='center' flexWrap='wrap' gap={6}>
                            <OutlineButton url='tel:06066' brdrColor='#58F267'>Ring oss</OutlineButton>
                        </Flex>
                        <Flex alignItems={{ lg: 'center' }} justify='center' direction={{ base: 'column', lg: 'row' }} position='relative' bottom='-100px' mt='-100px'>

                            <Flex bg='white' px={6} pt={5} pb={8} justify='center' color='#000000' borderRadius={4} boxShadow='0px 4px 8px rgba(0, 0, 0, 0.08)' flexDirection='column' maxW='800px' width='100%'>
                                <SectionTitle mb={2}>Bestill Time</SectionTitle>
                                <TextBlock pt='0'>Alle garantier blir ivaretatt</TextBlock>
                                <HeroFormNew services={services} workshops={workshops} />
                            </Flex>
                        </Flex>
                    </Box>
                </Container>
            </Box>
            <FeaturedServices featuredServices={featuredServices} />
            <FinancialFixbil />
            <BrandService />
            <Box as='section' bg={`linear-gradient(rgba(0,0,0,.4),rgba(0,0,0,.4)),url(${newBg.src})`} bgSize='cover' my={12}>
                <Container maxW='container.2xl' py={{ base: 16, lg: 104 }} color='white' textAlign='center'>
                    <SectionTitle><TextPrimary>Alt du må vite om dekkskiftet</TextPrimary></SectionTitle>
                    <Text maxW='600px' mx='auto' mt={5} mb={7} fontSize={{ lg: 18 }}>Det er ikke alltid like enkelt å vite når du må skifte dekk. Følger du ikke med kan det fort bli farlig og dyrt. Her er en kjapp oversikt over når og hvorfor du må skifte dekk i Norge.
                    </Text>
                    <PrimaryButton url='/artikler/dekkskift-bergen'>Les mer</PrimaryButton>
                </Container>
            </Box>
            <NewAboutUs />
            <Testimonial testimonials={testimonials} />
            <FAQSection></FAQSection>
            <Box as='section' pt={8}>
                <Container maxW='container.2xl' pb={{ base: 16, lg: 104 }} textAlign='center'>
                    <SectionTitle>Artikler</SectionTitle>
                    <ThreeBlogItems title />
                </Container>
            </Box>
            <FrontendFooter services={services} workshops={workshops} />

        </>
    )
}
export async function getServerSideProps(context) {
    const services = await getServices();
    const featuredServices = await getFeaturedServices();
    const workshops = await getWorkshops();
    const testimonials = await getTestimonials();
    return {
        props: { services, workshops, testimonials, featuredServices },
    }
}