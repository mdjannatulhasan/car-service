import { Box, Text } from '@chakra-ui/react';
import React from 'react';
import { Form } from '../../../sections/Common/Form';
import * as yup from 'yup'

const ContactForm = () => {
    return (
        <Box>
            <Form
                color='#4b4b4b'
                columns={2}
                fields={{
                    fullName: {
                        colSpan: 2,
                        label: "Navn",
                        placeholder: "Ditt Navn",
                        type: "text",
                        validate: yup.string().required(),
                    },
                    email: {
                        label: "Mail",
                        placeholder: "Mail",
                        type: "email",
                        validate: yup.string().email().required(),
                    },
                    telefon: {
                        label: "Telefon",
                        placeholder: "Telefon",
                        type: "tel",
                        validate: yup.string().required(),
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