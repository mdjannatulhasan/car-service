import React, { useState } from 'react';
import { useQuery } from "@tanstack/react-query"
import axios from 'axios';

export const getWorkshops = () => {
    return axios
        .get("https://fixbil-v2.vercel.app/api/workshops")
        .then((res) => res.data);
};

const useWorkshops = () => {
    const {
        isLoading: workshopLoading,
        data: workshopData,
        error
    } = useQuery(["workshopList"], getWorkshops)
    return { workshopData, workshopLoading };
};

export default useWorkshops;