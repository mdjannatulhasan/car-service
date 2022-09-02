import { Box, Flex, Image, Link, Text } from '@chakra-ui/react';
import React from 'react';
import ServiceSlideTitle from '../../atoms/ServiceSlideTitle';
import imgPlaceholder from './../../../images/placeholder-playing-tennis.png';

const SingleWorkshopSlider = ({ svg, sliderItemTitle, sliderItemText, path, slug }) => {
    return (
        <Box as={Flex} alignItems='flex-end'>
            <Box width='100%' as={Flex} flexDirection='column' justifyContent='flex-end' bgColor='white' bgSize='cover' px={8} py={14} _hover={{ bg: `url(${imgPlaceholder.src})`, bgSize: 'cover', cursor: 'pointer' }} boxShadow='0 2.4rem 4.8rem rgb(0 0 0 / 8%)' borderRadius={6}>
                <Link href={`/tjenester/${slug}`} _hover={{}}><Image src={path ? path + svg : svg} alt='' boxSize='90px' mb={1}></Image>
                    <ServiceSlideTitle color='inherit'>{sliderItemTitle}</ServiceSlideTitle></Link>
                {/* <Text color='white' pt={2} fontWeight={500}>{sliderItemText}</Text> */}
            </Box>
        </Box>
    );
};

export default SingleWorkshopSlider;