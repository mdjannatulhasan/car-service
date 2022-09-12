import React, { useEffect, useRef, useState } from 'react';
import GoogleMapReact from 'google-map-react'
import { Box } from '@chakra-ui/react';

const Map = ({ coordinates }) => {

    return (
        <Box height='300px' w='full'>
            <GoogleMapReact
                bootstrapURLKeys={{ key: 'AIzaSyD02t_VDReDcQESF7uPlqgE77nXfLWS7iU' }}
                defaultCenter={coordinates}
                center={coordinates}
                defaultZoom={10}
                margin={[50, 50, 50, 50]}
                options={""}
                onChange={() => { }}
                onChildClick={() => { }}
            >

            </GoogleMapReact>
        </Box>
    )
};

export default Map;