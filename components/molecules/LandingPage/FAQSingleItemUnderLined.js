import { AccordionButton, AccordionIcon, AccordionItem, AccordionPanel, Box } from '@chakra-ui/react';
import React from 'react';
import TextBlock from '../../atoms/TextBlock';

const FAQSingleItemUnderLined = ({ query, answer }) => {
    return (
        <AccordionItem borderBottom='1px solid' borderTop='none' borderBottomColor='gray.200' py={6}>
            {({ isExpanded }) => (<>
                <Box>
                    <AccordionButton>
                        <Box color={isExpanded ? 'linkText.400' : 'inherit'} flex='1' textAlign='left' fontSize={20} fontWeight={700}>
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

export default FAQSingleItemUnderLined;