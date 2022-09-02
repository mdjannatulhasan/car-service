import { Button, HStack, Input, useNumberInput } from '@chakra-ui/react';
import React from 'react';

const NumberInputs = ({ step, defaultValue, min, max }) => {
    const { getInputProps, getIncrementButtonProps, getDecrementButtonProps } =
        useNumberInput({
            step: step,
            defaultValue: defaultValue,
            min: min,
            max: max,
        })

    const inc = getIncrementButtonProps()
    const dec = getDecrementButtonProps()
    const input = getInputProps()
    return (
        <>
            <HStack maxW='320px' border='1px solid' borderColor='gray.200' borderRadius={6}>
                <Button {...inc} bgColor='transparent'>+</Button>
                <Input {...input} border='none' _focusVisible={{ outline: 'none', borderColor: 'transparent' }} _hover={{ outline: 'none', borderColor: 'transparent' }} maxW='50px' />
                <Button {...dec} bgColor='transparent'>-</Button>
            </HStack>
        </>
    );
};

export default NumberInputs;