import React, { useState } from 'react';
import { HeroFormMultistep } from './HeroFormMultistep';

const HeroFormNew = ({ services, path, workshops }) => {
    const [step, setStep] = useState(1);
    const increaseStep = () => {
        let newStep = step + 1;
        setStep(newStep);
    }
    const decreaseStep = () => {
        let newStep = step - 1;
        setStep(newStep);
    }
    return (
        <HeroFormMultistep servicesData={services} increaseStep={increaseStep} decreaseStep={decreaseStep} step={step} path={path} workshopData={workshops}></HeroFormMultistep>
    );
};

export default HeroFormNew;