import { Box, Container, Flex } from '@chakra-ui/react'
import Head from 'next/head'
import HeroTitle from '../../../components/atoms/HeroTitle';
import OutlineButton from '../../../components/atoms/OutlineButton';
import SectionTitle from '../../../components/atoms/SectionTitle';
import TextBlock from '../../../components/atoms/TextBlock';
import HeroForm from '../../../components/molecules/common/HeroForm';
import HeroForm2 from '../../../components/molecules/common/HeroForm2';
import { getFeaturedServices } from '../../../hooks/useFeaturedServices';
import { getServices } from '../../../hooks/useServices';
import { getTestimonials } from '../../../hooks/useTestimonials';
import { getWorkshops } from '../../../hooks/useWorkshops';
import FrontendFooter from '../../../sections/Common/FrontendFooter';
import FrontendHeader from '../../../sections/Common/FrontendHeader';
import BrandService from '../../../sections/Landing/BrandService';
import FAQSection from '../../../sections/Landing/FAQSection';
import FeaturedServices from '../../../sections/Landing/FeaturedServices';
import FinancialFixbil from '../../../sections/Landing/FinancialFixbil';
import NewAboutUs from '../../../sections/Landing/NewAboutUs';
import Testimonial from '../../../sections/Landing/Testimonial';
import herobg from './../../../images/hero.png'

export default function index({ services, workshops, testimonials, featuredServices }) {
    return (
        <>
            <Head>
                <link rel="shortcut icon" href='./../favicon.svg' />
                <title>Fixbil</title>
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
                                <HeroForm2 />
                            </Flex>
                        </Flex>
                    </Box>
                </Container>
            </Box>
            <Box as='section' bg={`linear-gradient(rgba(0,0,0,.4),rgba(0,0,0,.4)),url(${herobg.src})`} bgSize='cover' mt={12}>
                <Container maxW='container.2xl' py={{ base: 16, lg: 104 }}>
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
                        <Flex mb={{ base: 5, lg: 10 }} justify='center' flexWrap='wrap' gap={6}>
                            <OutlineButton url='/bestill-time' brdrColor='brand.400'>Bestill Time</OutlineButton>
                            <OutlineButton url='tel:06066' brdrColor='#58F267'>Ring oss</OutlineButton>
                        </Flex>
                        <Flex alignItems={{ lg: 'center' }} justify='center' direction={{ base: 'column', lg: 'row' }}>
                            <Flex bg='white' px={4} py={3} justify='center' color='#000000' borderRadius={4} boxShadow='0px 4px 8px rgba(0, 0, 0, 0.08)' flexDirection='column'>
                                <HeroForm />
                            </Flex>
                        </Flex>
                    </Box>
                </Container>
            </Box>
            <FeaturedServices featuredServices={featuredServices} />
            <FinancialFixbil />
            <BrandService />
            <NewAboutUs />
            <Testimonial testimonials={testimonials} />
            <FAQSection></FAQSection>

            <FrontendFooter services={services} workshops={workshops} />
        </>
    )
}
export async function getServerSideProps(context) {
    const services = await getServices();
    const featuredServices = await getFeaturedServices();
    const workshops = await getWorkshops();
    const testimonials = await getTestimonials();
    console.log(featuredServices)
    return {
        props: { services, workshops, testimonials, featuredServices },
    }
}