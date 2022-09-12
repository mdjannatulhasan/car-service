import React, { useState } from 'react';
import { useQuery } from "@tanstack/react-query"
import axios from 'axios';

const GetTestimonial = () => {
    const {
        isLoading: testimonialLoading,
        data: testimonialData,
        error
    } = useQuery(["testimonialList"], () => {
        return axios.get("/api/testimonials");
    })
    return { testimonialData, testimonialLoading };
};

export default GetTestimonial;