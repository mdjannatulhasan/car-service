import { Box, Container, Flex, Image, Text, VStack } from '@chakra-ui/react';
import React from 'react';
import PrimaryButton from '../../components/atoms/PrimaryButton';
import SectionSubTitle from '../../components/atoms/SectionSubTitle';
import SectionTitle from '../../components/atoms/SectionTitle';
import loanBg from './../../images/cta-lines.svg'
import loan from './../../images/loan.png'
const LoanSection = ({ pt }) => {
    return (
        <Box as='section' bg='#FDF1E9' pt={pt || 5} pb={16}>
            <Container maxW='container.xl'>
                <Box maxW='1200px' mx='auto' width='95%' position='relative' _after={{ content: '""', bg: '#333641', width: '105%', height: '84%', position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', zIndex: 0 }}>
                    <Flex align='center' direction={{ base: 'column', lg: 'row' }} justify='space-between' bg={`url(${loanBg.src}),linear-gradient(#5475E5,#5475E5)`} backgroundSize='auto 100%' position='relative' zIndex={2} p={{ base: 10, lg: 0 }} gap={{ base: 5, lg: 0 }}>
                        <Box pl={{ lg: 36 }}>
                            <SectionSubTitle color='white'>Utsett faktura uten renter</SectionSubTitle>
                            <VStack spacing={7} align='flex-start'>
                                <SectionTitle color='white'>Søk om utsettelse i dag</SectionTitle>
                                <PrimaryButton>Les Mer</PrimaryButton>
                            </VStack>
                        </Box>
                        <Box>
                            <Image src={loan.src} alt='Loan' height='370px'></Image>
                        </Box>
                    </Flex>
                </Box>
            </Container>
        </Box>
    );
};

export default LoanSection;