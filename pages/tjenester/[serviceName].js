import { Box, Container, Flex, Grid, GridItem, Link, Text, VStack } from '@chakra-ui/react'
import Head from 'next/head'
import HeroTitle from './../../components/atoms/HeroTitle'
import FrontendHeader from './../../sections/Common/FrontendHeader'
import herobg from './.././../images/hero.png'
import FrontendFooter from './../../sections/Common/FrontendFooter'
import { useRouter } from 'next/router'
import { getServices } from '../../hooks/useServices'
import SectionTitle from '../../components/atoms/SectionTitle'
import SectionText300 from '../../components/atoms/SectionText300'
import PrimaryButton from '../../components/atoms/PrimaryButton'
import ImagwWithOrangeShape from '../../components/molecules/LandingPage/ImagwWithOrangeShape'
import mail from '../../images/mail.jpeg'
import AllServices from '../../sections/tjenester/AllServices'
import { getWorkshops } from '../../hooks/useWorkshops'
import TextBlock from '../../components/atoms/TextBlock'
import HeroFormNew from '../../sections/Common/HeroFormNew'

export default function Home({ services, workshops }) {
    const router = useRouter();
    const { serviceName } = router.query;

    let thisService = services?.filter(service => service.slug === serviceName);
    return (
        <>
            <Head>
                <link rel="shortcut icon" href='./../favicon.svg' />
                <title>{thisService[0]?.name} - Fixbil</title>
                <link rel="canonical" href={`https://fixbil.no/tjenester/${thisService[0].slug}/`} />
                <meta name="description" content={thisService[0].metaDesc}></meta>
                <meta property="og:locale" content="nb_NO" />
                <meta property="og:type" content="article" />
                <meta property="og:title" content={`${thisService[0]?.name} - Fixbil`} />
                <meta property="og:description" content={thisService[0].metaDesc} />
                <meta property="og:url" content={`https://fixbil.no/tjenester/${thisService[0].slug}/`} />
                <meta property="og:site_name" content="Fixbil" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={`${thisService[0]?.name} - Fixbil`} />
                <meta name="twitter:description" content={thisService[0].metaDesc}></meta>
            </Head>
            <FrontendHeader services={services} />
            <Box as='section' bg={`linear-gradient(rgba(0,0,0,.4),rgba(0,0,0,.4)),url(${herobg.src})`} bgSize='cover' mt={12}>
                <Container maxW='container.2xl' pt={{ base: 16, lg: 104 }} mb='100px'>
                    <VStack color='white' textAlign='center' spacing={12}>
                        <HeroTitle>
                            <Box as='span' color='brand.400'>{thisService[0]?.name}</Box><br />
                        </HeroTitle>
                        <Flex alignItems={{ lg: 'center' }} justify='center' direction={{ base: 'column', lg: 'row' }} position='relative' bottom='-100px' marginTop='-80px !important' w='full'>
                            <Flex bg='white' px={6} pt={5} pb={8} justify='center' color='#000000' borderRadius={4} boxShadow='0px 4px 8px rgba(0, 0, 0, 0.08)' flexDirection='column' maxW='800px' width='100%'>
                                <SectionTitle mb={2}>Bestill Time</SectionTitle>
                                <TextBlock pt='0'>Alle garantier blir ivaretatt</TextBlock>
                                <HeroFormNew services={services} path='./../' />
                            </Flex>
                        </Flex>
                    </VStack>
                </Container>
            </Box>
            <Box as='section' pt={16} pb={0}>
                <Container maxW='container.2xl' bg='#f7f7f7' py={12} borderRadius={8} px={8}>
                    <Grid templateColumns={{ lg: 'repeat(5,1fr)' }} gap={10} alignItems='center'>

                        <GridItem colSpan={{ lg: 2 }} height='100%' pb={6}>
                            <ImagwWithOrangeShape imageSec={mail} />
                        </GridItem>
                        <GridItem colSpan={{ lg: 3 }}>
                            <SectionTitle color='#4B4B4B'>
                                {thisService[0]?.name}
                            </SectionTitle>
                            <SectionText300>
                                <Flex ml='3px' className='customTextBox' direction='column' gap={4} dangerouslySetInnerHTML={{ __html: thisService[0]?.description }}></Flex>
                            </SectionText300>
                            <Box mt={5} ml='3px'>
                                <PrimaryButton url='/bestill-time'>Bestill Time</PrimaryButton>
                            </Box>
                        </GridItem>
                    </Grid>
                </Container>
            </Box>
            <AllServices services={services} path={'../'} imgWithBg={true} smallText={true} title='Alle våre tjenester' />
            <FrontendFooter services={services} workshops={workshops} />
        </>
    )
}
export async function getServerSideProps(context) {
    const services = await getServices();
    const workshops = await getWorkshops();
    return {
        props: { services, workshops }, // will be passed to the page component as props
    }
}