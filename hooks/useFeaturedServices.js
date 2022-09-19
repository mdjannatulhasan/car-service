import React, { useState } from 'react';
import { useQuery } from "@tanstack/react-query"
import axios from 'axios';

export const getFeaturedServices = () => {
    return axios
        .get("http://localhost:3000/api/featuredServices")
        .then((res) => res.data);
};

const useFeaturedServices = () => {
    const {
        isLoading,
        data: featuredServicesData,
        error
    } = useQuery(["featuredServiceList"], getFeaturedServices)
    return { featuredServicesData, isLoading };
};

export default useFeaturedServices;