import { Grid, GridItem } from '@chakra-ui/react';
import React from 'react';
import SectionTitle from '../../components/atoms/SectionTitle';
import BlogGridItem from '../../components/molecules/Blog/BlogGridItem';
import blog1 from './.././../images/Blog1.png'
import blog2 from './.././../images/Blog2.png'
import blog3 from './.././../images/Blog3.png'

const ThreeBlogItems = ({ title }) => {
    return (
        <>
            {title || <SectionTitle>{'Flere artikler'}</SectionTitle>}
            <Grid templateColumns={{ lg: 'repeat(3,1fr)' }} gap={8} pt={12}>
                <GridItem><BlogGridItem imageSrc={blog1} heading='Alt du må vite om dekkskift' body='Det er ikke alltid like enkelt å vite når du må skifte dekk. Følger du ikke med kan det fort bli farlig og dyrt. Her er en kjapp oversikt over når og' url='/artikler/dekkskift-bergen' /></GridItem>
                <GridItem><BlogGridItem imageSrc={blog2} heading='7 ting du kan fikse selv før EU-kontrollen' body='Moderne biler er veldig tekniske og kan regnes for å være rullende datamaskiner. Derfor kreves det teknisk spesialkompetanse for å utbedre' url='/artikler/eu-kontroll-bergen' /></GridItem>
                <GridItem><BlogGridItem imageSrc={blog3} heading='Dette stryker 3 av 10 biler av på EU-kontroll' body='Om lag 30 prosent av norske biler har feil med lysene når de kommer til EU-kontroll, viser nye tall. Halvparten av feilene gjelder bilens hovedlys.' url='/artikler/sjekk-eu-kontroll' /></GridItem>
            </Grid>
        </>
    );
};

export default ThreeBlogItems;