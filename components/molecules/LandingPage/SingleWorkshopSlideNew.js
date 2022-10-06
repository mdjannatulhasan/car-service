import { Box, Flex, Grid, GridItem, HStack, Image, Link, Text } from '@chakra-ui/react';
import React from 'react';
import AllServiceSliderTitle from '../../atoms/AllServiceSliderTitle';
import { ArrowRightIcon } from '@heroicons/react/solid';
import { Image as NextImage } from 'next/image';

const SingleWorkshopSliderNew = ({ imageIcon, sliderTitle, url, text, path, roundedBg, tel }) => {
    return (
        <Grid templateColumns='repeat(3,1fr)' bg='brand.btn' boxShadow='0px 4px 12px -3px rgba(0, 0, 0, 0.14), 0px 4px 6px -2px rgba(0, 0, 0, 0.05)' borderRadius={100} alignItems='center' height='100%'>
            <GridItem height='100%'>
                <Link display='flex' alignItems='center' bg={roundedBg || 'brand.100'} borderLeftRadius={100} fontSize={18} href={tel ? `tel:${tel}` : url} p={3} width='100%' height='100%'>
                    <Image as={NextImage} src={path ? `${path + imageIcon}` : `${imageIcon}`} alt='el-bil' mx='auto'></Image>
                </Link>
            </GridItem>
            <GridItem colSpan={2} p={2}>
                <Link fontSize={18} href={url} textAlign='left' pl={{ lg: 2 }} pr={{ lg: 2 }} _hover={{ textDecoration: 'none' }} display='block' >
                    <AllServiceSliderTitle fontWeight={500}>{sliderTitle}</AllServiceSliderTitle>

                </Link>
            </GridItem>
        </Grid>
    );
};

export default SingleWorkshopSliderNew;