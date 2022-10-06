import { Box, Button, Flex, HStack, Image, Link, Text, VStack } from '@chakra-ui/react';
import { ArrowRightIcon, PlusIcon } from '@heroicons/react/solid';
import React from 'react';
import AllServiceSliderTitle from '../../atoms/AllServiceSliderTitle';
import PrimaryButton from '../../atoms/PrimaryButton';
import { Image as NextImage } from 'next/image';

const SingleSlideAllService = ({ imageIcon, sliderTitle, url, text, path, linkName, tel, imgWithBg }) => {
    return (
        <Box p={6} boxShadow='0px 6px 13px -3px rgb(0 0 0 / 14%), 0px 4px 26px -3px rgb(0 0 0 / 5%)' borderRadius={8} textAlign='center' height='100%' display='flex' flexDirection='column' border='1px solid' borderColor='brand.btn' justifyContent='center' alignItems='center' bg='#ffffff'>

            {imgWithBg ? <Link bg={'brand.400'} display='inline-flex' borderRadius={100} width='80px' height='80px' fontSize={18} href={tel ? `tel:${tel}` : url}><Image as={NextImage} src={path ? `${path + imageIcon}` : `${imageIcon}`} alt='el-bil' p={5} mx='auto'></Image></Link> :
                <Link display='inline-flex' borderRadius={100} width='80px' height='80px' fontSize={18} href={tel ? `tel:${tel}` : url}><Image as={NextImage} src={path ? `${path + imageIcon}` : `${imageIcon}`} alt='el-bil' mx='auto'></Image></Link>}
            <Link fontSize={18} href={url} _hover={{ textDecoration: 'none' }} mt={4} display='block'><AllServiceSliderTitle>{sliderTitle}</AllServiceSliderTitle></Link>
            <VStack mt={4} spacing={3}>
                {/* <Link fontSize={18} href={url} color='linkText.500'>{buttonTitle}</Link>  */}
                <Link fontWeight={300} href={url} _hover={{ textDecoration: 'none' }}>{text}</Link>
                {linkName && <Box>
                    <Link color='brand.btn2' _hover={{ textDecoration: 'none' }} href={url}><Flex gap={2} borderBottom='1px solid' borderBottomColor='brand.btn2'>{linkName} <ArrowRightIcon width='16px' /></Flex></Link>
                </Box>}
            </VStack>
        </Box>
    );
};

export default SingleSlideAllService;