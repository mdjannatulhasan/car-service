import React, { useState } from 'react';
import { useQuery } from "@tanstack/react-query"
import axios from 'axios';

export const getServices = () => {
    return axios
        .get("https://fixbil.no/api/services")
        .then((res) => res.data);
};
const useServices = () => {
    const {
        isLoading,
        data: servicesData,
        error
    } = useQuery(["serviceList"], getServices)
    return { servicesData, isLoading };
};

export default useServices;