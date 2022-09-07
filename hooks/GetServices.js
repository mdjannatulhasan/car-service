import React, { useState } from 'react';
import { useQuery } from "@tanstack/react-query"
import axios from 'axios';

const GetServices = () => {
    const {
        isLoading,
        data: servicesData,
        error
    } = useQuery(["serviceList"], () => {
        return axios.get("/api/featuredServices");
    })
    return { servicesData, isLoading };
};

export default GetServices;