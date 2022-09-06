import { AccordionButton, AccordionIcon, AccordionItem, AccordionPanel, Box } from '@chakra-ui/react';
import React from 'react';
import TextBlock from '../../atoms/TextBlock';

const FAQSingleItem = ({ query, answer }) => {
    return (
        <AccordionItem borderLeft='2px solid' borderTop='none' borderBottom='none' borderLeftColor='brand.400' pl={{ lg: '30px' }} mb={6}>
            {({ isExpanded }) => (<>
                <Box>
                    <AccordionButton>
                        <Box color={isExpanded ? 'brand.400' : 'inherit'} flex='1' textAlign='left' fontSize={20} fontWeight={500}>
                            {query}
                        </Box>
                        <AccordionIcon />
                    </AccordionButton>
                </Box>
                <AccordionPanel pb={4}>
                    <TextBlock pt='0' pb='0'>{answer}</TextBlock>
                </AccordionPanel>
            </>)}
        </AccordionItem>
    );
};

export default FAQSingleItem;