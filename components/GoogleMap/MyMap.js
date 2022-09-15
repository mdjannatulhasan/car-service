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
const delay = ms => new Promise(
    resolve => setTimeout(resolve, ms)
);
const MyMap = ({ address, id }) => {

    const [coordinates, setCoordinates] = useState({ lat: 0, lng: 0 })
    const getCoordinates = async (address) => {
        if (id >= 11) {
            console.log('before');

            await delay(3000);

            console.log('after');
            var geocoder = new google.maps.Geocoder();
            geocoder.geocode({ 'address': address }, function (results, status) {
                if (status == google.maps.GeocoderStatus.OK) {
                    setCoordinates({ lat: results[0].geometry.location.lat(), lng: results[0].geometry.location.lng() });
                    // console.log(results[0].geometry.location.lat(), results[0].geometry.location.lng())
                } else {
                    console.log('Geocode was not successful for the following reason: ' + status);
                }
            });
        } else {
            var geocoder = new google.maps.Geocoder();
            geocoder.geocode({ 'address': address }, function (results, status) {
                if (status == google.maps.GeocoderStatus.OK) {
                    setCoordinates({ lat: results[0].geometry.location.lat(), lng: results[0].geometry.location.lng() });
                    // console.log(results[0].geometry.location.lat(), results[0].geometry.location.lng())
                } else {
                    console.log('Geocode was not successful for the following reason: ' + status);
                }
            });
        }

    }
    return (
        <Box height='100%' w='full' minH='200px'>

            <GoogleMapReact
                bootstrapURLKeys={{ key: 'AIzaSyD02t_VDReDcQESF7uPlqgE77nXfLWS7iU' }}
                center={coordinates}
                defaultZoom={14}
                margin={[0, 0, 0, 0]}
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