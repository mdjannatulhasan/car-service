import { Box, Grid, GridItem, Image } from '@chakra-ui/react';
import React from 'react';
import eaSport from './../../images/ea-sports.svg'
import eurosport from './../../images/eurosport.svg'
import exxon from './../../images/exxon.svg'
const LandingIcons = () => {
    return (
        <Box as='section' bg='#FDF1E9' pt={5} pb={10}>
            <Grid maxW='760px' mx='auto' templateColumns={{ sm: 'repeat(2,1fr)', md: 'repeat(3,1fr)', lg: 'repeat(5,1fr)' }} alignItems='center' gap={5}>
                <GridItem><Image src={eaSport?.src} alt='Ea Sport Logo' mx='auto'></Image></GridItem>
                <GridItem><Image src={eurosport?.src} alt='Ea Sport Logo' mx='auto'></Image></GridItem>
                <GridItem><Image src={exxon?.src} alt='Ea Sport Logo' mx='auto'></Image></GridItem>
                <GridItem><Image src={eurosport?.src} alt='Ea Sport Logo' mx='auto'></Image></GridItem>
                <GridItem><Image src={exxon?.src} alt='Ea Sport Logo' mx='auto'></Image></GridItem>
            </Grid>
        </Box>
    );
};

export default LandingIcons;