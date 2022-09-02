import { Flex, Link, Text } from '@chakra-ui/react';
import React from 'react';

const Breadcrumbs = ({ middlePart, middlePartUrl, workshopName }) => {
    return (
        <Flex color='sectionText.500' mt={3} gap={1}><Link href='/'>Hjem</Link>/<Link href={middlePartUrl}>{middlePart}</Link>/<Text>{workshopName}</Text></Flex>
    );
};

export default Breadcrumbs;