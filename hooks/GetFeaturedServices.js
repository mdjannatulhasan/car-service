import React, { useState } from 'react';
import { useQuery } from "@tanstack/react-query"
import axios from 'axios';

const GetFeaturedServices = () => {
    const {
        isLoading,
        data: featuredServicesData,
        error
    } = useQuery(["featuredServiceList"], () => {
        return axios.get("/api/featuredServices");
    })
    return { featuredServicesData, isLoading };
};

export default GetFeaturedServices;