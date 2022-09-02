import { Container, Grid, GridItem, Image, Text } from '@chakra-ui/react';
import React from 'react';
import HeroTitle from '../../components/atoms/HeroTitle';
import PrimaryButton from '../../components/atoms/PrimaryButton';

const LandingHeroSlide = ({ image, alt, title, text, buttonTitle, buttonUrl }) => {
    return (
        <Container maxW='container.xl' mt={16}>
            <Grid templateColumns={{ lg: 'repeat(2, 1fr)' }} gap={10} alignItems='center'>
                <GridItem>
                    <Image src={image} width='100%' alt={alt} />
                </GridItem>
                <GridItem pb={{ base: '20px', lg: '0' }}>
                    <HeroTitle>
                        {title}
                    </HeroTitle>
                    <Text fontSize={18} pt={5} pb={10} color='#586a8d'>
                        {text}
                    </Text>
                    <PrimaryButton url={buttonUrl}>{buttonTitle}</PrimaryButton>
                </GridItem>
            </Grid>
        </Container>
    );
};

export default LandingHeroSlide;