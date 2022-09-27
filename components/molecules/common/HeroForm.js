import React from 'react';
import { Form } from '../../../sections/Common/Form';
import * as yup from 'yup'
const HeroForm = () => {
    return (
        <Form
            columns={5}
            columnsSm={2}
            columnsBase={2}
            api="/api/submit-form?type=heroBestill"
            method="POST"
            success={{
                message: "Success! Thank you for contacting us.",
            }}
            fields={{
                date: {
                    colSpan: 1,
                    placeholder: "Velg dato",
                    type: "text",
                    validate: yup.string().required('*obligatorisk'),
                },
                skiltnummer: {
                    colSpan: 1,
                    placeholder: "Skiltnummer",
                    type: "text",
                    validate: yup.string().required('*obligatorisk'),
                },
                telefon: {
                    colSpan: 1,
                    placeholder: "Telefon",
                    type: "tel",
                    validate: yup.string().required('*obligatorisk'),
                },
                mail: {
                    colSpan: 1,
                    placeholder: "Mail",
                    type: "email",
                    validate: yup.string().email('Vennligst legg til en gyldig e-post').required('*obligatorisk'),
                },
            }}
            button={{
                colSpanLg: 1,
                colSpanMd: 2,
                colSpanSm: 2,
                colSpanBase: 2,
                text: "Bestill",
                loadingText: "Sending...",
            }}
        />
    );
};

export default HeroForm;