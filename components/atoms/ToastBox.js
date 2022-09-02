import { Box } from '@chakra-ui/react';
import React from 'react';

const ToastBox = ({ children, color }) => {
    return (
        <Box fontSize={13} fontWeight={700} bg='white' color={color || 'red.600'} width='50px' p='1px' textAlign='center' border='2px solid' borderColor={color || 'red.600'} borderRadius='100px'>{children}</Box>
    );
};

export default ToastBox;