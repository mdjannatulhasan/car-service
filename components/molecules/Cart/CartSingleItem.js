import { Box, Grid, GridItem, Heading, HStack, Image, Text } from '@chakra-ui/react';
import React from 'react';
import { Image as NextImage } from 'next/image';
import NumberInputs from '../ServicePage/NumberInputs';

const CartSingleItem = ({ img, alt, heading, value, min, max, description }) => {

    return (
        <Grid templateColumns={{ lg: 'repeat(9,1fr)' }} alignItems='center' mb={6} gap={4}>
            <GridItem colSpan={6}>
                <HStack spacing={5}>
                    <Box bg='brand.200' maxW='130px'>
                        <Image as={NextImage} src={img} alt={alt}></Image>
                    </Box>
                    <Box>
                        <Heading fontSize={22}>{heading}</Heading>
                        <Text color='sectionText.500' my={2} fontSize={17}>{description}</Text>
                    </Box>
                </HStack>
            </GridItem>
            <GridItem colSpan={3}>
                {/* <Box maxW='150px'>
                    <NumberInputs step={1} defaultValue={value || 5} min={min || 2} max={max || 20} />
                </Box> */}
            </GridItem>
        </Grid>
    );
};

export default CartSingleItem;