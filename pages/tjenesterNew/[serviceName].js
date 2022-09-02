import { Accordion, Box, Button, Container, Divider, Flex, Grid, GridItem, HStack, Image, Input, Link, NumberInput, Select, Text, useNumberInput, VStack } from '@chakra-ui/react'
import { HeartIcon } from '@heroicons/react/outline'
import Head from 'next/head'
import { useRouter } from 'next/router'
import Script from 'next/script'
import HeroTitle from '../../components/atoms/HeroTitle'
import OutlineButton from '../../components/atoms/OutlineButton'
import PrimaryButton from '../../components/atoms/PrimaryButton'
import TextBlock from '../../components/atoms/TextBlock'
import FAQSingleItemUnderLined from '../../components/molecules/LandingPage/FAQSingleItemUnderLined'
import ReviewStars from '../../components/molecules/LandingPage/ReviewStars'
import GetServices from '../../hooks/GetServices'
import FrontendFooter from '../../sections/Common/FrontendFooter'
import FrontendHeader from '../../sections/Common/FrontendHeader'
import LoanSection from '../../sections/Landing/LoanSection'
import icon from './../../images/el-bil.png'
import tesla from './../../images/tesla.jpeg'
const Tjenester = () => {
    const router = useRouter()
    const { serviceName } = router.query;

    const { data, isLoading } = GetServices();
    const service = data?.data.find(service => service?.slug === serviceName)
    return (
        <>
            <Head>
                <link rel="shortcut icon" href='./../favicon.svg' />
                <title>Fixbil - {service?.name}</title>
            </Head>
            <FrontendHeader />
            <Box as='section' pt={16} pb={16}>
                <Container maxW='container.xl'>
                    <Grid templateColumns={{ lg: 'repeat(8, 1fr)' }} gap={10}>
                        <GridItem>
                            <Flex direction={{ base: 'row', lg: 'column' }} maxW={100}>
                                {data?.data.map(singleService => <Link key={singleService?.id} href='' mb={3}><Image src={`../${singleService?.imageIcon}`} boxSize='30px' alt=''></Image>{singleService?.name}</Link>)}
                            </Flex>
                        </GridItem>
                        <GridItem colSpan={{ lg: 7 }}>
                            <Grid templateColumns={{ lg: 'repeat(7, 1fr)' }} gap={10}>
                                <GridItem colSpan={{ lg: 3 }}>
                                    <Image alt='' src={tesla?.src} minHeight={{ lg: '550px' }} objectFit='cover'></Image>
                                    <Flex mt={3} gap={2} align='center'>
                                        <Text color='sectionText.600' fontWeight={700}>SHARE</Text>
                                        <i className='fa fa-facebook'></i>
                                        <i className='fa fa-instagram'></i>
                                        <i className='fa fa-youtube'></i>
                                    </Flex>
                                </GridItem>
                                <GridItem colSpan={{ lg: 4 }}>
                                    <VStack align='flex-start' spacing={5}>
                                        <Text color='sectionText.500'><Link href='/'>Hjem</Link> / <Link href='/tjenester'>Tjenester</Link> / {service?.name}</Text>
                                        <HeroTitle>{service?.name}</HeroTitle>
                                        <ReviewStars />
                                        <Flex gap={2}>
                                            <Text color='linkText.400' fontWeight={700} fontSize={24}>$29.99</Text><Text pt='8px' textDecoration='line-through' color='blackAlpha.600' fontWeight={500}>$99.99</Text>
                                        </Flex>
                                        <TextBlock pt='0' pb='0'>
                                            Service består av jevnlig vedlikehold og undersøkelse av bilen for å sørge for optimal ytelse og trafikksikkerhet. Dette blir gjort i samsvar med bilens servicehefte med kontrollpunkter som er spesifikke for bilmerket og modell.

                                            Bilservice anbefales gjerne en gang i året, men er også litt avhengig av ofte og hvor mye du bruker bilen . Det finnes to typer serviceintervaller, tidsintervall og kilometer intervall.

                                            Bilservice en gang i året pleier å holde for de fleste, dersom du ikke kjører unormalt langt. For yrkesbiler kan det ofte være behov for service to ganger i året. De fleste moderne biler har en servicelampe som tennes automatisk når det er på tide med service. Denne funksjonen tar hensyn til både kilometerstand og tidsrom.
                                        </TextBlock>
                                    </VStack>
                                    <Divider my={10} orientation='horizontal' borderColor='gray.400' />
                                    <Grid gap={7} mt={8} templateColumns={{ lg: 'repeat(2,1fr)' }}>
                                        <PrimaryButton>Bestill</PrimaryButton>
                                        <OutlineButton><HeartIcon width='25px' /> Bestill</OutlineButton>
                                    </Grid>
                                    <Accordion allowMultiple mt={9}>
                                        <FAQSingleItemUnderLined
                                            query='Sed eget accumsan ipsum. Praesent dignissim?'
                                            answer='Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam euismod orci sed tristique placerat. Fusce in ligula urna. Fusce eget nunc et libero accumsan rutrum quis nec lectus. Quisque luctus sem nibh, quis ornare neque consectetur varius. Maecenas rhoncus consectetur rutrum.'
                                        />
                                        <FAQSingleItemUnderLined
                                            query='After curabitur eu laoreet libero eget en vel odio?'
                                            answer='Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam euismod orci sed tristique placerat. Fusce in ligula urna. Fusce eget nunc et libero accumsan rutrum quis nec lectus. Quisque luctus sem nibh, quis ornare neque consectetur varius. Maecenas rhoncus consectetur rutrum.'
                                        />
                                        <FAQSingleItemUnderLined
                                            query='A eget euismod dignissim, felis tortor mollis eros, non ultricies turpis eget leo?'
                                            answer='Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam euismod orci sed tristique placerat. Fusce in ligula urna. Fusce eget nunc et libero accumsan rutrum quis nec lectus. Quisque luctus sem nibh, quis ornare neque consectetur varius. Maecenas rhoncus consectetur rutrum.'
                                        />
                                        <FAQSingleItemUnderLined
                                            query='Curabitur elementum eu metus ut consequat?'
                                            answer='Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam euismod orci sed tristique placerat. Fusce in ligula urna. Fusce eget nunc et libero accumsan rutrum quis nec lectus. Quisque luctus sem nibh, quis ornare neque consectetur varius. Maecenas rhoncus consectetur rutrum.'
                                        />
                                    </Accordion>
                                </GridItem>
                            </Grid>
                        </GridItem>
                    </Grid>
                </Container>
            </Box>
            <LoanSection pt={16} />
            <FrontendFooter />

            <Script src='https://kit.fontawesome.com/5cbfd0d562.js' />
        </>
    )
}

export default Tjenester