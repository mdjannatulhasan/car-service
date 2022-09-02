import React, { useState } from 'react';
import { useQuery } from "@tanstack/react-query"
import axios from 'axios';

const GetServices = () => {
    const {
        isLoading,
        data,
        error
    } = useQuery(["serviceList"], () => {
        return axios.get("/api/services");
    })
    console.log(isLoading)
    return { data, isLoading };
};

export default GetServices;