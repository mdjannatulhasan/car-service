import { Box, Button, HStack, Image, Link, Text } from '@chakra-ui/react';
import { PlusIcon } from '@heroicons/react/solid';
import React from 'react';
import AllServiceSliderTitle from '../../atoms/AllServiceSliderTitle';
import ToastBox from '../../atoms/ToastBox';

const SingleSlideAllService = ({ imageIcon, sliderTitle, url, text, path, roundedBg, tel }) => {
    return (
        <Box p={6} boxShadow='0px 4px 12px -3px rgba(0, 0, 0, 0.14), 0px 4px 6px -2px rgba(0, 0, 0, 0.05)' borderRadius={8} textAlign='center' height='100%' display='flex' flexDirection='column' justifyContent='center' alignItems='center'>
            {/* <ToastBox color={color}>{percent}</ToastBox> */}
            <Link bg={roundedBg || 'brand.100'} display='inline-flex' borderRadius={100} width='80px' height='80px' fontSize={18} href={tel ? `tel:${tel}` : url}><Image src={path ? `${path + imageIcon}` : `${imageIcon}`} alt='el-bil' p={5} mx='auto'></Image></Link>
            <Link fontSize={18} href={url} _hover={{ textDecoration: 'none' }} mt={4} display='block'><AllServiceSliderTitle>{sliderTitle}</AllServiceSliderTitle></Link>
            <HStack mt={3}>
                {/* <Link fontSize={18} href={url} color='linkText.500'>{buttonTitle}</Link>  */}
                <Text fontWeight={300}>{text}</Text>
            </HStack>
        </Box>
    );
};

export default SingleSlideAllService;