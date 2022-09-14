import { Box, Text } from '@chakra-ui/react';
import React from 'react';
import { Form } from '../../../sections/Common/Form';
import * as yup from 'yup'

const ContactForm = () => {
    return (
        <Box>
            <Form
                plColor='#E53E3E'
                color='#4b4b4b'
                columns={2}
                fields={{
                    fullName: {
                        colSpan: 2,
                        placeholder: "Ditt Navn",
                        type: "text",
                        validate: yup.string().required(),
                    },
                    email: {
                        placeholder: "Mail",
                        type: "email",
                        validate: yup.string().email().required(),
                    },
                    telefon: {
                        placeholder: "Telefon",
                        type: "tel",
                        validate: yup.string().required(),
                    },
                    address: {
                        colSpan: 2,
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