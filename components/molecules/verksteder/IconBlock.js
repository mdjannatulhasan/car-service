import { Text } from '@chakra-ui/react';
import { MapIcon } from '@heroicons/react/solid';
import React from 'react';
import IconWithBgColor from '../../atoms/IconWithBgColor';

const IconBlock = ({ title, children, icon }) => {
    return (
        <>
            <IconWithBgColor bgColor='brand.100' icon={icon}></IconWithBgColor>
            <Text mt={2} fontWeight={700} fontSize={18}>{title}</Text>
            {children}
        </>
    );
};

export default IconBlock;