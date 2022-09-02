import { Box, Container, Flex, Grid, GridItem, Image, Text, useNumberInput, VStack } from '@chakra-ui/react'
import Head from 'next/head'
import { useRouter } from 'next/router'
import Script from 'next/script'
import HeroTitle from '../../components/atoms/HeroTitle'
import ReviewSliderTitle from '../../components/atoms/ReviewSliderTitle'
import SectionTitle from '../../components/atoms/SectionTitle'
import TextBlock from '../../components/atoms/TextBlock'
import Breadcrumbs from '../../components/molecules/verksteder/Breadcrumbs'
import FrontendFooter from '../../sections/Common/FrontendFooter'
import FrontendHeader from '../../sections/Common/FrontendHeader'
import AllServicesSlider from '../../sections/Landing/AllServicesSlider'
import LoanSection from '../../sections/Landing/LoanSection'
import WorkshopSlider from '../../sections/Landing/WorkshopSlider'
import ContactFormSection from '../../sections/verksteder/ContactFormSection'
import tesla from './../../images/tesla.jpeg'
const Verksteder = () => {
    const router = useRouter()
    const { workshopName } = router.query;

    const { getInputProps, getIncrementButtonProps, getDecrementButtonProps } =
        useNumberInput({
            step: 1,
            defaultValue: 19,
            min: 5,
            max: 60,
        })

    const inc = getIncrementButtonProps()
    const dec = getDecrementButtonProps()
    const input = getInputProps()


    return (
        <>
            <Head>
                <link rel="shortcut icon" href='./../favicon.svg' />
                <title>{workshopName}</title>
            </Head>
            <FrontendHeader />
            <Box as='section' pt={12} pb={12} bg='brand.200'>
                <Container maxW='container.xl'>
                    <HeroTitle>Fixbil Arna</HeroTitle>
                    <Breadcrumbs middlePart='Verksteder' middlePartUrl='/verksteder' workshopName={workshopName} />
                </Container>
            </Box>
            <Box as='section' py={16}>
                <Container maxW='container.xl'>
                    <Grid templateColumns={{ lg: 'repeat(2, 1fr)' }} gap={10}>
                        <GridItem>
                            <VStack align='flex-start' spacing={5}>
                                <ReviewSliderTitle fontSize={38}>Velkommen til ditt lokale bilverksted i Arna</ReviewSliderTitle>
                                <TextBlock pt='0' pb='0'>
                                    Hos Fixbil Arna ønsker vi deg velkommen til et topp moderne bilverksted på Arna. Våre vennlige ansatte sørger for at du får en god opplevelse og vi legger vekt på kvalitetssikring gjennom alle ledd før bilen blir tilbakelevert. Hver enkelt kunde får personlig oppfølging, og vi går alltid nøye gjennom informasjon om pris og reparasjon før arbeidet utføres, slik at du ikke trenger å vær redd for uforutsette kostnader.
                                </TextBlock>
                                <ReviewSliderTitle>Verksted og Service</ReviewSliderTitle>
                                <TextBlock pt='0' pb='0'>
                                    Alt arbeidet hos Fixbil Arna blir utført av spesialiserte mekanikere og vi garanterer både arbeid og bildeler til konkurransedyktige priser. Du kan være sikker på at det blir brukt utstyr av topp kvalitet ved alle reparasjoner.
                                </TextBlock>
                            </VStack>
                        </GridItem>
                        <GridItem>
                            <Image alt='' src={tesla?.src} minHeight={{ lg: '100%' }} objectFit='cover'></Image>
                            <Flex mt={3} gap={2} align='center'>
                                <Text color='sectionText.600' fontWeight={700}>SHARE</Text>
                                <i className='fa fa-facebook'></i>
                                <i className='fa fa-instagram'></i>
                                <i className='fa fa-youtube'></i>
                            </Flex>
                        </GridItem>

                    </Grid>
                </Container>
            </Box>
            <AllServicesSlider path='../'></AllServicesSlider>
            <Box as='section' mb={16}>
                <Container maxW='container.xl'>

                    <Grid templateColumns={{ lg: 'repeat(2,1fr)' }} mt={5} alignItems='center' gap={10}>
                        <GridItem>
                            <Image alt='' src={tesla?.src} objectFit='cover'></Image>
                        </GridItem>
                        <GridItem>
                            <SectionTitle>EU Kontroll</SectionTitle>
                            <TextBlock pt='6' pb='0'>
                                Ved EU-kontroll gir våre sertifiserte mekanikere en nøyaktig vurdering av bilens tilstand. Du kan alltid stole på at vi får jobben gjort til oppsatt tidspunkt og vi kan også gi et uforpliktende tilbud på utbedring av eventuelle feil eller mangler. <br />
                                Ta kontakt med en av våre hyggelige medarbeidere og bestill time i dag!
                            </TextBlock>
                        </GridItem>
                    </Grid>
                </Container>
            </Box>

            <LoanSection pt={16} />
            <Box as='section' py={16}>
                <Container maxW='container.xl'>
                    <SectionTitle>Text Header</SectionTitle>
                    <TextBlock pt='6' pb='0'>
                        Ved EU-kontroll gir våre sertifiserte mekanikere en nøyaktig vurdering av bilens tilstand. Du kan alltid stole på at vi får jobben gjort til oppsatt tidspunkt og vi kan også gi et uforpliktende tilbud på utbedring av eventuelle feil eller mangler. <br />
                        Ta kontakt med en av våre hyggelige medarbeidere og bestill time i dag!
                    </TextBlock>
                </Container>
            </Box>
            <ContactFormSection />
            <Box mt='-150px'>
                {<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1976.16246437892!2d5.346915015996798!3d60.31037528201281!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x463cf9c0cc9e2a65%3A0x176e72e8689e8518!2sFanavegen%2015%2C%205221%20Nesttun%2C%20Norway!5e0!3m2!1sen!2sbd!4v1661342206646!5m2!1sen!2sbd" style={{ width: "100%", height: "450px", loading: "lazy", referrerpolicy: "no-referrer-when-downgrade" }}></iframe>}
            </Box>
            <WorkshopSlider path='../' secTitle='Other Workshops' pb={16} />
            <FrontendFooter />

            <Script src='https://kit.fontawesome.com/5cbfd0d562.js' />
        </>
    )
}

export default Verksteder