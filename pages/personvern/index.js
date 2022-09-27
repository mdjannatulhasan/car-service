import { EmailIcon, PhoneIcon } from '@chakra-ui/icons';
import { Box, Container, Flex, Grid, GridItem, Link, Text, VStack } from '@chakra-ui/react';
import { ClockIcon, LocationMarkerIcon } from '@heroicons/react/solid';
import Head from 'next/head';
import React from 'react';
import HeroTitle from '../../components/atoms/HeroTitle';
import TextPrimary from '../../components/atoms/TextPrimary';
import MyMap from '../../components/GoogleMap/MyMap';
import ContactForm from '../../components/molecules/verksteder/ContactForm';
import { getServices } from '../../hooks/useServices';
import { getWorkshops } from '../../hooks/useWorkshops';
import Blog from '../../sections/Blog/Blog';
import FrontendFooter from '../../sections/Common/FrontendFooter';
import FrontendHeader from '../../sections/Common/FrontendHeader';
import InfoSec from '../../sections/verksteder/InfoSec';
import herobg from './.././../images/hero.png'

const index = ({ services, workshops }) => {
    const thisWorkshop = {
        location: 'Fanavegen 15, 5221 Nesttun',
        mail: 'post@fixbil.no',
        mobile: '06066',
        openingHours: 'Mandag til Fredag 08:00 - 16:00',
    }
    return (
        <>
            <Head>
                <link rel="shortcut icon" href='./../favicon.svg' />
                <title>Fixbil - Personvern</title>
            </Head>
            <FrontendHeader services={services} />
            <Box as='section' bg={`linear-gradient(rgba(0,0,0,.4),rgba(0,0,0,.4)),url(${herobg.src})`} bgSize='cover' mt={14}>
                <Container maxW='container.2xl' py={{ base: 16, lg: 104 }}>
                    <VStack color='white' textAlign='center' spacing={12}>
                        <HeroTitle>
                            <>Personvern</>
                        </HeroTitle>
                    </VStack>
                </Container>
            </Box>
            <Box className='customTextBox'>
                <Container maxW='container.2xl' py={{ base: 16, lg: 16 }} color='#262125'>
                    <Text fontSize='30px' fontWeight='600' mb={6}>Personvern</Text>
                    <VStack alignItems='flex-start' spacing='10px' fontSize={18}>
                        <Text>Firmaets daglig leder, er behandlingsansvarlig for virksomhetens behandling av personopplysninger. Erklæringen inneholder opplysninger du har krav på når det samles inn opplysninger fra nettstedene våre og generell informasjon om hvordan vi behandler personopplysninger.</Text>
                        <Text><strong>Vi bruker informasjonskapsler (cookies) for å gi deg en så god brukeropplevelse som mulig</strong><strong>. Ved videre bruk av nettstedet aksepterer du at slik informasjon benyttes.</strong></Text>
                        <Text>På dette nettstedet logger vi anonym informasjon om alle besøkende. Vi bruker cookies hovedsakelig for trafikkmåling og optimalisering av innhold og brukeropplevelse. Denne informasjonen er anonymisert og kan ikke spores tilbake til deg som enkeltperson.</Text>
                        <Text>Innholdsfortegnelse</Text>
                        <ul>
                            <li>1 Informasjonskapsler – hva det er og hvordan det fungerer</li>
                            <li>2 Hva vi bruker informasjonskapsler til</li>
                            <li>3 Innhenting av informasjon</li>
                            <li>4 Hvordan slette informasjonskapsler</li>
                        </ul>
                        <h4>Informasjonskapsler – hva det er og hvordan det fungerer</h4>
                        <Text>Informasjonskapsler – eller cookies – er noe de aller fleste nettsider benytter seg av i dag. En informasjonskapsel er en liten tekstfil som legges i din nettlesers internminne og gjør at vi kan se hva du trykker på, hvordan du navigerer på nettsiden samt hvordan innholdet på nettsiden presterer. Videre samler vi blant annet inn informasjon om navigasjon, tid for besøk, hvilken nettleser du bruker og så videre. Dette gjør vi slik at vi best mulig kan tilpasse innholdet på nettstedet til deg som bruker. De fleste nettlesere (Google Chrome, Firefox, Internet Explorer, Safari, osv.) er stilt inn til å akseptere informasjonskapsler automatisk, men du kan selv velge å endre innstillingene slik at informasjonskapslene ikke blir akseptert. Vi gjør oppmerksom på at dette kan medføre at svært mange nettsider ikke lenger vil fungere som de skal.</Text>
                        <h4>Hva vi bruker informasjonskapsler til</h4>
                        <Text><strong>Google Analytics</strong></Text>
                        <Text>Analyseverktøyet Google Analytics benyttes for å studere trafikk, bruksmønstre og trender på nettstedet. Dataene som samles inn brukes for å optimalisere brukeropplevelsen og tilpasse innholdet på nettsiden. I henhold til Googles retningslinjer for bruk av Google Analytics samles det ikke inn personlig identifiserbar informasjon om deg som bruker. Dataene som samles inn lagres på Googles tjenere. Dersom du vil reservere deg mot at Google Analytics samler inn data om deg kan du  <Link href="https://tools.google.com/dlpage/gaoptout/" target="_blank" rel="noreferrer noopener">be om å bli ekskludert</ Link>.</Text>
                        <Text><strong>Google Tag Manager</strong></Text>
                        <Text>Google Tag Manager håndterer sporingskoder og refererer til sporingsoppsett og tracking til tredjepartsløsninger som Universal Analytics (Google Analytics) og brukes til optimalisering av nettsiden og markedsføringstjenester. Alt av sporingskoder kjøres og håndteres via Google Tag Manager.</Text>
                        <Text>Hva som lagres: Dine bevegelser og visse handlinger på nettstedet (f.eks. om du trykker på «Legg i handlekurven» i en nettbutikk). All data er anonymisert og vi lagrer ingen sensitiv informasjon som: kredittkortopplysninger, telefonnummer, adresse eller annen form for data som kan identifisere deg som person.</Text>
                        <Text><strong>GOOGLE DISPLAYNETTVERK</strong></Text>
                        <Text>Informasjonskapselen for Google analytics medfører at tredjepartsleverandører, inkludert Google, kan vise målrettede annonser på diverse nettsider. Disse annonsene er da basert på hvilke nettsider du tidligere har besøkt. Det brukes ikke informasjon som kan identifisere deg som person. Dette er også i henhold til Google sin personvernpolitikk.</Text>
                        <Text><strong>Facebook</strong> <strong>Pixel</strong></Text>
                        <Text>Facebook Pixel er et analyseverktøy som lar oss måle effektiviteten av annonsering fra Facebook ved å spore handlingene brukeren utfører på nettstedet med tanke på optimalisering av Facebook Ads (bygge Audience og remarketing). Man kan bruke denne informasjonen til å:</Text>
                        <ul>
                            <li>Sørge for at annonser vises til de riktige personene</li>
                            <li>Bygge opp annonsepublikum</li>
                            <li>Låse opp ytterligere annonseringsverktøy på Facebook</li>
                        </ul>
                        <Text>Hva som lagres: Hvilke annonser brukeren har sett på Facebook, Hvilke sider brukeren har besøkt og hvilke konverteringer (bestilling, kontakt o.l.) brukeren har utført.</Text>
                        <Text><strong>Hotjar</strong></Text>
                        <Text>Kartlegger interaksjonen brukeren har med nettstedet. For å hjelpe oss å forstå hvordan besøkende samhandler med nettstedet, registrerer Hotjar besøkendes økter. Hotjar-skriptet er en websocket-tilkobling som sender følgende informasjon til Hotjar sine tjenere:</Text>
                        <ul>
                            <li>HTML-endringer som skjer under brukerens økt på nettstedet</li>
                            <li>Musebevegelser</li>
                            <li>Museklikk</li>
                            <li>Scrolle-bevegelser</li>
                            <li>Tastetrykk for hvitlistede handlinger</li>
                            <li>Statistikk for om visningsstørrelsen for nettleseren endres</li>
                        </ul>
                        <Text>Hver hendelse som spores lagres i Hotjars sky-database ved hjelp av et tidsstempel som senere brukes til å spille av hendelsene i sekvensiell rekkefølge. Hotjar-skriptet sporer besøkende når de besøker forskjellige sider ved hjelp av en første-parti informasjonskapsel, slik at man kan spille av hele økten i et enkelt opptak. Ingen sensitiv informasjon eller brukerinformasjon hentes eller lagres.</Text>
                        <Text><strong>Sporingspiksler</strong></Text>
                        <Text>Sporingspikslene på nettstedet benyttes til sporing av konverteringer og brukertilpasset markedsføring. De er ikke containerkoder, og sender ikke tilbake personlige opplysninger. All info på ThumbAd er hashed for å opprette en bruker-ID som er brukbar for vår slutt. Pikslene aktiveres kun basert på handlingen / hendelsen i GTM.</Text>
                        <Text><strong>KONTAKTSKJEMA</strong></Text>
                        <Text>WordPress plugin Contact form 7 brukes i våre kontaktskjema. Opplysningene i kontaktskjema blir ikke lagret noe annet sted enn hos mottaker a kontaktskjemaet. Når du sender inn et kontaktskjema, vil informasjonen du legger inn altså vises i en epost hos mottaker. Vanligvis er mottaker en kontakt adresse adresse i vårt domene, eller en annen epostadresse på det samme domenet.</Text>
                        <Text><strong>Eksempel på skjema:</strong></Text>
                        <ul>
                            <li>Kontaktskjema</li>
                            <li>Når man ønsker å prøve et produkt eller tjeneste</li>
                            <li>Ved kjøp av produkter eller tjenester på en nettside</li>
                            <li>Ved påmelding til webinar, kurs og konferanser</li>
                            <li>Når man laster ned dokumenter som e-bøker eller annet</li>
                            <li>Ved påmelding til å motta nyhetsbrev eller blogg på e-post</li>
                        </ul>
                        <Text><strong>Formålet med informasjonen som innhentes:</strong></Text>
                        <ul>
                            <li>Å gi brukeren tilgang til våre produkter og tjenester</li>
                            <li>Å sende sende relevant informasjon til brukeren</li>
                            <li>Å kunne ta kontakt for å tilby produkter eller tjenester</li>
                        </ul>
                        <h4>Hvordan slette informasjonskapsler</h4>
                        <Text>Normalt sett er de fleste nettlesere stilt inn til å godta informasjonskapsler. Vi gjør oppmerksom på at du kan slette disse ved å følge instruksjonene for sletting av informasjonskapsler i din nettleser. Du finner informasjonen om dette i “Hjelp”-funksjonen i nettleseren din. Vær oppmerksom på at å begrense tilgangen til informasjonskapsler kan påvirke funksjonaliteten på nettstedet.</Text>
                        <Text><strong>Hvis du vil fjerne informasjonskapsler (</strong><strong>cookies</strong><strong>) fra </strong><strong>datamaskinen</strong><strong>, kan du bruke disse veiledningene: </strong></Text>
                        <ul>
                            <li> <Link href="https://support.mozilla.org/no/kb/delete-cookies-remove-info-websites-stored" target="_blank" rel="noopener"><strong>Firefox</strong></ Link></li>
                            <li> <Link href="https://support.google.com/chrome/answer/95647?hl=no/" target="_blank" rel="noopener"><strong>Chrome</strong></ Link></li>
                            <li> <Link href="https://support.microsoft.com/en-us/kb/278835#/en-us/kb/278835/" target="_blank" rel="noopener"><strong>Internet Explorer</strong></ Link></li>
                            <li> <Link href="https://support.apple.com/kb/PH17191?locale=no_NO" target="_blank" rel="noopener"><strong>Safari</strong></ Link></li>
                        </ul>
                    </VStack>
                </Container>
            </Box>
            <FrontendFooter services={services} workshops={workshops} />
        </>
    );
};

export default index;
export async function getServerSideProps(context) {
    const services = await getServices();
    const workshops = await getWorkshops();
    return {
        props: { services, workshops },
    }
}
