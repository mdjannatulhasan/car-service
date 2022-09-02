import { Box, Button, HStack, Image, Link, Text } from '@chakra-ui/react';
import { PlusIcon } from '@heroicons/react/solid';
import React from 'react';
import AllServiceSliderTitle from '../../atoms/AllServiceSliderTitle';
import ToastBox from '../../atoms/ToastBox';

const SingleSlideAllService = ({ percent, imageIcon, sliderTitle, buttonTitle, url, price, color, path }) => {
    return (
        <Box bg='brand.200' p={6} _hover={{ boxShadow: '0 1px 3px 0 rgba(0,0,0,.1)' }}>
            {/* <ToastBox color={color}>{percent}</ToastBox> */}
            <Link fontSize={18} href={url}><Image src={path ? `${path + imageIcon}` : `${imageIcon}`} alt='el-bil' height='100px' p={2} my={6}></Image></Link>
            <Link fontSize={18} href={url} _hover={{ textDecoration: 'none' }}><AllServiceSliderTitle>{sliderTitle}</AllServiceSliderTitle></Link>
            <HStack mt={3} fontWeight={700}>
                {/* <Link fontSize={18} href={url} color='linkText.500'>{buttonTitle}</Link>  */}
                <Text textDecoration='line-through' color='blackAlpha.600' fontSize={14}>{price}</Text>
            </HStack>
            <Box mt={3} textAlign='end'>
                <Link fontSize={18} href={url}><Button bg='' color='blackAlpha.600' border='1px solid' borderColor='blackAlpha.600' p={3}>
                    <PlusIcon width={23} />
                </Button></Link>
            </Box>
        </Box>
    );
};

export default SingleSlideAllService;