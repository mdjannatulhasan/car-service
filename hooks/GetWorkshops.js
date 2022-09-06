import React, { useState } from 'react';
import { useQuery } from "@tanstack/react-query"
import axios from 'axios';

const GetWorkshops = () => {
    const {
        isLoading,
        data,
        error
    } = useQuery(["serviceList"], () => {
        return axios.get("/api/workshops");
    })
    return { data, isLoading };
};

export default GetWorkshops;