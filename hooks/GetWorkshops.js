import React, { useState } from 'react';
import { useQuery } from "@tanstack/react-query"
import axios from 'axios';

const GetWorkshops = () => {
    const {
        isLoading: workshopLoading,
        data: workshopData,
        error
    } = useQuery(["workshopList"], () => {
        return axios.get("/api/workshops");
    })
    return { workshopData, workshopLoading };
};

export default GetWorkshops;