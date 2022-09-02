import { Box, Divider, Flex, Image, Text, VStack } from '@chakra-ui/react';
import React from 'react';
import ReviewSliderTitle from '../../atoms/ReviewSliderTitle';
import TextBlock from '../../atoms/TextBlock';
import ReviewStars from './ReviewStars';

const ReviewSlider = ({ image, sliderTitle, price, text, nameWithAddress }) => {
    return (
        <Flex align='center' backgroundSize='auto 100%' position='relative' zIndex={2} gap={10} direction={{ base: 'column', lg: 'row' }} bg='white'>
            <Image src={image?.src} alt='' objectFit='cover' maxW={{ lg: '400px' }} height={{ lg: '450px' }}></Image>
            <Flex px={10} direction='column' pb={10} pt={10}>
                <VStack spacing={8} align='flex-start'>
                    <Box>
                        <ReviewSliderTitle>{sliderTitle}</ReviewSliderTitle>
                        {/* <Text color='linkText.500' fontWeight={700}>{price}</Text> */}
                    </Box>
                    <Divider />
                    <ReviewStars />
                    <TextBlock pt='0'>{text}</TextBlock>
                </VStack>
                <Text fontWeight={700} mt={8}>{nameWithAddress}</Text>
            </Flex>
        </Flex>
    );
};

export default ReviewSlider;