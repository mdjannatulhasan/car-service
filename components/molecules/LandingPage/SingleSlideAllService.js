import { Box, Button, HStack, Image, Link, Text } from '@chakra-ui/react';
import { PlusIcon } from '@heroicons/react/solid';
import React from 'react';
import AllServiceSliderTitle from '../../atoms/AllServiceSliderTitle';
import ToastBox from '../../atoms/ToastBox';

const SingleSlideAllService = ({ percent, imageIcon, sliderTitle, buttonTitle, url, text, color, path }) => {
    return (
        <Box p={6} boxShadow='0px 4px 12px -3px rgba(0, 0, 0, 0.14), 0px 4px 6px -2px rgba(0, 0, 0, 0.05)' borderRadius={8} textAlign='center'>
            {/* <ToastBox color={color}>{percent}</ToastBox> */}
            <Link bg='brand.100' display='inline-flex' borderRadius={100} width='80px' height='80px' fontSize={18} href={url}><Image src={path ? `${path + imageIcon}` : `${imageIcon}`} alt='el-bil' p={5} mx='auto'></Image></Link>
            <Link fontSize={18} href={url} _hover={{ textDecoration: 'none' }}><AllServiceSliderTitle>{sliderTitle}</AllServiceSliderTitle></Link>
            <HStack mt={3} fontWeight={700}>
                {/* <Link fontSize={18} href={url} color='linkText.500'>{buttonTitle}</Link>  */}
                <Text color='blackAlpha.600' fontWeight={400} fontSize={14}>{text}</Text>
            </HStack>
        </Box>
    );
};

export default SingleSlideAllService;