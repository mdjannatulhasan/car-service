import React from 'react';
import { Form } from '../../../sections/Common/Form';
import * as yup from 'yup'
const HeroForm2 = () => {
    return (
        <Form
            columns={2}
            columnsSm={2}
            columnsBase={2}
            api="/api/submit-form?type=heroBestill"
            method="POST"
            success={{
                message: "Success! Thank you for contacting us.",
            }}
            inputBg='#F5F5F5'
            fields={{
                date: {
                    colSpan: 1,
                    placeholder: "Valg dato",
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
                checkbox: {
                    colSpan: 2,
                    colSpanBase: 2,
                    label: "Jeg godkjenner personvern & vilkårene for å bestille time.",
                    type: "checkbox",
                    validate: yup.string().email('Vennligst legg til en gyldig e-post').required('*obligatorisk'),
                },
            }}
            button={{
                width: 'auto',
                text: "Bestill",
                loadingText: "Sending...",
            }}
        />
    );
};

export default HeroForm2;