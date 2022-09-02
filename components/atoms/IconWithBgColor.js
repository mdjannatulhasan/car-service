import { Box } from '@chakra-ui/react';
import React from 'react';

const IconWithBgColor = ({ bgColor, icon }) => {
    return (
        <Box bg={bgColor} color='brand.600' display='inline-block' p={4} borderRadius={6}>
            {icon}
        </Box>
    );
};

export default IconWithBgColor;