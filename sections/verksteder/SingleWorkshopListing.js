import { Box, Grid, GridItem, Text } from '@chakra-ui/react';
import React from 'react';
import MyMap from '../../components/GoogleMap/MyMap';

const SingleWorkshopListing = ({ workshop }) => {
    return (
        <Box>
            <Grid templateColumns='repeat(2,1fr)'>
                <GridItem>
                    <MyMap address={workshop?.location}></MyMap>
                </GridItem>
                <GridItem>
                    <Text>{workshop?.name}</Text>
                    <Text>{workshop?.location}</Text>
                </GridItem>
            </Grid>
        </Box>
    );
};

export default SingleWorkshopListing;