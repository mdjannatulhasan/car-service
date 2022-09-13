import React, { useEffect, useRef, useState } from 'react';
import GoogleMapReact from 'google-map-react'
import { Box } from '@chakra-ui/react';
import { LocationMarkerIcon } from '@heroicons/react/solid'
import Script from 'next/script';

const markerStyle = {
    position: "absolute",
    top: "100%",
    left: "50%",
    transform: "translate(-50%, -100%)"
};

const MyMap = ({ address }) => {

    const [coordinates, setCoordinates] = useState({ lat: 0, lng: 0 })
    const getCoordinates = async (address) => {
        var geocoder = new google.maps.Geocoder();
        geocoder.geocode({ 'address': address }, function (results, status) {
            if (status == google.maps.GeocoderStatus.OK) {
                setCoordinates({ lat: results[0].geometry.location.lat(), lng: results[0].geometry.location.lng() });
            }
        });
    }

    return (
        <Box height='300px' w='full'>

            <GoogleMapReact
                bootstrapURLKeys={{ key: 'AIzaSyD02t_VDReDcQESF7uPlqgE77nXfLWS7iU', libraries: ['places', 'geometry', 'drawing', 'visualization'] }}
                center={coordinates}
                defaultZoom={14}
                margin={[50, 50, 50, 50]}
                options={""}
                onChange={() => { }}
                onChildClick={() => { }}
                yesIWantToUseGoogleMapApiInternals={true}
                onGoogleApiLoaded={() => getCoordinates(address)}
            >
                <LocationMarkerIcon style={markerStyle} lat={coordinates?.lat} lng={coordinates?.lng} width='40px' color='#F36424' text='my marker' />
            </GoogleMapReact>
        </Box>
    )
}

export default MyMap;