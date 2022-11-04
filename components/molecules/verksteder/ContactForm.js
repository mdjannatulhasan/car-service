import { Box, Text } from "@chakra-ui/react";
import React from "react";
import { Form } from "../../../sections/Common/Form";
import * as yup from "yup";
import { KontaktForm } from "../../../sections/Common/kontaktForm";

const ContactForm = ({ workshopData }) => {
    return (
        <Box>
            <KontaktForm workshopData={workshopData} />
        </Box>
    );
};

export default ContactForm;
