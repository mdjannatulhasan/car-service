import nc from "next-connect";
import nodemailer from "nodemailer";

const handler = nc({
    onError: (err, req, res) => {
        console.error(err.stack);
        res.status(500).end({ status: "error" });
    },
    onNoMatch: (req, res) => {
        res.status(404).end("Method not allowed!");
    },
}).post(async (req, res) => {
    // extract the type of mail
    const { type } = req.query;

    // create a transporter with the credentials
    const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: process.env.SMTP_PORT,
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
        },
    });

    switch (type) {
        case "bestill":
            await handleBestillFormMail(transporter, req.body);
            break;
        case "contact":
            await handleContactFormMail(transporter, req.body);
            break;
        case "heroBestill":
            await handleHeroFormMail(transporter, req.body);
            break;
        case "pristilbud":
            await handlePristilbudFormMail(transporter, req.body);
            break;
    }

    return res.send({
        status: "success",
    });
});

// function for sending out emails from bestill page
const handleBestillFormMail = async (transporter, body) => {
    const {
        services,
        message,
        licensePlate,
        fullName,
        workshop,
        email,
        telefon,
        date,
    } = body;
    await transporter.sendMail({
        from: "Fixbil Web <no-reply@fixbil.no>",
        to: process.env.TO_EMAIL,
        subject: `${fullName}`,
        text: `
Name: ${fullName}
Phone: ${telefon}
Date: ${date}
Services: ${services.join(", ")}
License plate number: ${licensePlate}
Workshop: ${workshop}
Email: ${email}
Message:
${message}
`,
    });
};

// function for sending out emails from bestill page
const handlePristilbudFormMail = async (transporter, body) => {
    const {
        message,
        licensePlate,
        fullName,
        workshop,
        email,
        distance,
        telefon,
        agreedRegCorrect,
        agreedTOC,
        fileUploaded,
        imgbase64
    } = body;
    await transporter.sendMail({
        from: "Fixbil Web <no-reply@fixbil.no>",
        to: process.env.TO_EMAIL,
        subject: `${fullName}`,
        text: `
Name: ${fullName}
Phone: ${telefon}
Distance: ${distance}
License plate number: ${licensePlate}
Workshop: ${workshop}
Email: ${email}
Registration Correct Confirmation: ${agreedRegCorrect && 'Agreed'}
Agreed with TOC: ${agreedTOC}
Message:
${message}
`,
        attachments: [
            {
                path: imgbase64
            }
        ]
    });
};

// function for sending out emails from contact page
const handleContactFormMail = async (transporter, body) => {
    const { fullName, email, telefon, message } = body;
    await transporter.sendMail({
        from: "Fixbil Web <no-reply@fixbil.no>",
        to: process.env.TO_EMAIL,
        subject: `${fullName}`,
        text: `
Name: ${fullName}
Email: ${email}
Phone: ${telefon}
Message:
${message}
    `,
    });
};

// function for sending out emails from contact page
const handleHeroFormMail = async (transporter, body) => {
    const { date, skiltnummer, telefon, mail } = body;
    await transporter.sendMail({
        from: "Fixbil Web <no-reply@fixbil.no>",
        to: process.env.TO_EMAIL,
        subject: `${skiltnummer}`,
        text: `
Date: ${date}
Skiltnummer: ${skiltnummer}
Phone: ${telefon}
Mail: ${mail}
    `,
    });
};

export default handler;
