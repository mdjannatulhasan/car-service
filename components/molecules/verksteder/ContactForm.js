import { Box, Text } from "@chakra-ui/react";
import React from "react";
import { Form } from "../../../sections/Common/Form";
import * as yup from "yup";

const ContactForm = () => {
    return (
        <Box>
            <Form
                plColor="#E53E3E"
                color="#4b4b4b"
                columns={2}
                api="/api/submit-form?type=contact"
                method="POST"
                success={{
                    message: "Success! Thank you for contacting us.",
                    redirect: '/pristilbud-sendt'
                }}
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
                    message: {
                        colSpan: 2,
                        type: "textarea",
                        placeholder: "Skriv inn din melding her",
                    },
                    checkbox: {
                        colSpan: 2,
                        value: false,
                        label: "Jeg godkjenner <a href='/personvern'>personvern & vilkårene</a> for å bestille time.",
                        type: "checkbox",
                        validate: yup.boolean().oneOf([true], 'Must Agree the reg is correct'),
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
