import React, { useState } from 'react';
import { useQuery } from "@tanstack/react-query"
import axios from 'axios';

export const getWorkshops = () => {
    return axios
        .get("http://localhost:3000/api/workshops")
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