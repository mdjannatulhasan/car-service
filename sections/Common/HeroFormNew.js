import React, { useState } from 'react';
import { HeroFormMultistep } from './HeroFormMultistep';

const HeroFormNew = ({ services, path }) => {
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
        <HeroFormMultistep servicesData={services} increaseStep={increaseStep} decreaseStep={decreaseStep} step={step} path={path}></HeroFormMultistep>
    );
};

export default HeroFormNew;