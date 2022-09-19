import React, { useState } from 'react';
import { useQuery } from "@tanstack/react-query"
import axios from 'axios';

export const getTestimonials = () => {
    return axios
        .get("https://fixbil-v2.vercel.app/api/testimonials")
        .then((res) => res.data);
};

const useTestimonials = () => {
    const {
        isLoading: testimonialLoading,
        data: testimonialData,
        error
    } = useQuery(["testimonialList"], getTestimonials)
    return { testimonialData, testimonialLoading };
};

export default useTestimonials;