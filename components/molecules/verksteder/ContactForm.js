import { Box, Text } from '@chakra-ui/react';
import React from 'react';
import { Form } from '../../../sections/Common/Form';
import * as yup from 'yup'

const ContactForm = () => {
    return (
        <Box>
            <Text color='sectionText.700' mb={5} fontWeight={700} fontSize={18}>Send Us message</Text>
            <Form
                columns={2}
                fields={{
                    fullName: {
                        colSpan: 2,
                        label: "Full Name",
                        type: "text",
                        validate: yup.string().required(),
                    },
                    email: {
                        colSpan: 2,
                        label: "Email",
                        type: "email",
                        validate: yup.string().email().required(),
                    },
                    address: {
                        colSpan: 2,
                        label: "Address",
                        type: "textarea",
                        placeholder: 'Enter Your Message',
                    },
                }}
                button={{
                    text: "Send",
                    loadingText: "Sending...",
                }}
            />
        </Box>
    );
};

export default ContactForm;