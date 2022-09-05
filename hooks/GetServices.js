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
    return { data, isLoading };
};

export default GetServices;