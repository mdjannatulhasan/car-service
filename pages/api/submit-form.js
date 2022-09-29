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
    let workshopEmail = ''
    if (workshop == 'fixbil-arna') {
        workshopEmail = 'arna@fixbil.no'
    } else if (workshop == 'fixbil-damsgaard-karosseri') {
        workshopEmail = 'damsgaardkarosseri@fixbil.no'
    } else if (workshop == 'fixbil-fana-bilverksted') {
        workshopEmail = 'fana@fixbil.no'
    } else if (workshop == 'fana-dekksenter') {
        workshopEmail = 'fanadekk@fixbil.no'
    } else if (workshop == 'fixbil-knarvik') {
        workshopEmail = 'knarvik@fixbil.no'
    } else if (workshop == 'fixbil-landas') {
        workshopEmail = 'landaas@fixbil.no'
    } else if (workshop == 'fixbil-mollendalsveien') {
        workshopEmail = 'hartveit@fixbil.no'
    } else if (workshop == 'fixbil-nesttun') {
        workshopEmail = 'nesttun@fixbil.no'
    } else if (workshop == 'fixbil-olsvik') {
        workshopEmail = 'olsvik@fixbil.no'
    } else if (workshop == 'fixbil-sotra') {
        workshopEmail = 'sotra@fixbil.no'
    } else if (workshop == 'fana-dekksenter') {
        workshopEmail = 'fanadekk@fixbil.no'
    } else if (workshop == 'fixbil-asane') {
        // workshopEmail = 'asane@fixbil.no'
    }
    await transporter.sendMail({
        from: "Fixbil Web <no-reply@fixbil.no>",
        to: [process.env.TO_EMAIL, workshopEmail],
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
    await transporter.sendMail({
        from: "Fixbil Web <no-reply@fixbil.no>",
        to: email,
        subject: `Fixbil.no - Takk for din bestilling`,
        html: `
        <table style="width:100%;">
            <tr>
                <td>
                    Hei ${fullName},
                </td>
            </tr>
            <tr>
                <td style="padding-top:16px;">Takk for din bestilling.<br>
                    Vi kontakter deg ganske snart for å bekrefte bestillingen din.</td>
            </tr>
            <tr>
                <td style="padding-top:32px;">Med vennlig hilsen,</td>
            </tr>
            <tr>
                <td>Team Fixbil</td>
            </tr>
            <tr>
                <td>
                    <a href='https://fixbil.no'><img src="https://fixbil-v2.vercel.app/_next/static/media/Logo_Fixbil.7c2697d8.png" alt="" width="80px"></a>
                </td>
            </tr>
            <tr>
                <td>
                    <table>
                        <td>
                            <a href='https://fixbil.no'><img src="https://fixbil-v2.vercel.app/_next/static/media/fb.1eae54bf.png" alt="" width="20px"></a>
                        </td>
                        <td><a href="">Følg oss på facebook</a></td>
                    </table>
                </td>
            </tr>
        </table>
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
    let workshopEmail = ''
    if (workshop == 'fixbil-arna') {
        workshopEmail = 'arna@fixbil.no'
    } else if (workshop == 'fixbil-damsgaard-karosseri') {
        workshopEmail = 'damsgaardkarosseri@fixbil.no'
    } else if (workshop == 'fixbil-fana-bilverksted') {
        workshopEmail = 'fana@fixbil.no'
    } else if (workshop == 'fana-dekksenter') {
        workshopEmail = 'fanadekk@fixbil.no'
    } else if (workshop == 'fixbil-knarvik') {
        workshopEmail = 'knarvik@fixbil.no'
    } else if (workshop == 'fixbil-landas') {
        workshopEmail = 'landaas@fixbil.no'
    } else if (workshop == 'fixbil-mollendalsveien') {
        workshopEmail = 'hartveit@fixbil.no'
    } else if (workshop == 'fixbil-nesttun') {
        workshopEmail = 'nesttun@fixbil.no'
    } else if (workshop == 'fixbil-olsvik') {
        workshopEmail = 'olsvik@fixbil.no'
    } else if (workshop == 'fixbil-sotra') {
        workshopEmail = 'sotra@fixbil.no'
    } else if (workshop == 'fana-dekksenter') {
        workshopEmail = 'fanadekk@fixbil.no'
    } else if (workshop == 'fixbil-asane') {
        workshopEmail = 'asane@fixbil.no'
    }
    await transporter.sendMail({
        from: "Fixbil Web <no-reply@fixbil.no>",
        to: [process.env.TO_EMAIL, workshopEmail],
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
    await transporter.sendMail({
        from: "Fixbil Web <no-reply@fixbil.no>",
        to: email,
        subject: `Fixbil.no - Takk for din bestilling`,
        html: `
        <table style="width:100%;">
            <tr>
                <td>
                    Hei ${fullName},
                </td>
            </tr>
            <tr>
                <td style="padding-top:16px;">Takk for din bestilling.<br>
                    Vi kontakter deg ganske snart for å bekrefte bestillingen din.</td>
            </tr>
            <tr>
                <td style="padding-top:32px;">Med vennlig hilsen,</td>
            </tr>
            <tr>
                <td>Team Fixbil</td>
            </tr>
            <tr>
                <td>
                    <a href='https://fixbil.no'><img src="https://fixbil-v2.vercel.app/_next/static/media/Logo_Fixbil.7c2697d8.png" alt="" width="80px"></a>
                </td>
            </tr>
            <tr>
                <td>
                    <table>
                        <td>
                            <a href='https://fixbil.no'><img src="https://fixbil-v2.vercel.app/_next/static/media/fb.1eae54bf.png" alt="" width="20px"></a>
                        </td>
                        <td><a href="">Følg oss på facebook</a></td>
                    </table>
                </td>
            </tr>
        </table>
`,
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
    await transporter.sendMail({
        from: "Fixbil Web <no-reply@fixbil.no>",
        to: email,
        subject: `Fixbil.no - Takk for din bestilling`,
        html: `
        <table style="width:100%;">
            <tr>
                <td>
                    Hei ${fullName},
                </td>
            </tr>
            <tr>
                <td style="padding-top:16px;">Takk for din bestilling.<br>
                    Vi kontakter deg ganske snart for å bekrefte bestillingen din.</td>
            </tr>
            <tr>
                <td style="padding-top:32px;">Med vennlig hilsen,</td>
            </tr>
            <tr>
                <td>Team Fixbil</td>
            </tr>
            <tr>
                <td>
                    <a href='https://fixbil.no'><img src="https://fixbil-v2.vercel.app/_next/static/media/Logo_Fixbil.7c2697d8.png" alt="" width="80px"></a>
                </td>
            </tr>
            <tr>
                <td>
                    <table>
                        <td>
                            <a href='https://fixbil.no'><img src="https://fixbil-v2.vercel.app/_next/static/media/fb.1eae54bf.png" alt="" width="20px"></a>
                        </td>
                        <td><a href="">Følg oss på facebook</a></td>
                    </table>
                </td>
            </tr>
        </table>
`,
    });
};

// function for sending out emails from contact page
const handleHeroFormMail = async (transporter, body) => {
    const { date, licensePlate, telefon, email, services, message } = body;
    await transporter.sendMail({
        from: "Fixbil Web <no-reply@fixbil.no>",
        to: process.env.TO_EMAIL,
        subject: `${licensePlate}`,
        text: `
Date: ${date}
Skiltnummer: ${licensePlate}
Phone: ${telefon}
Mail: ${email}
Services: ${services}
Message: ${message}
    `,
    });
    await transporter.sendMail({
        from: "Fixbil Web <no-reply@fixbil.no>",
        to: email,
        subject: `Fixbil.no - Takk for din bestilling`,
        html: `
        <table style="width:100%;">
            <tr>
                <td>
                    Hei,
                </td>
            </tr>
            <tr>
                <td style="padding-top:16px;">Takk for din bestilling.<br>
                    Vi kontakter deg ganske snart for å bekrefte bestillingen din.</td>
            </tr>
            <tr>
                <td style="padding-top:32px;">Med vennlig hilsen,</td>
            </tr>
            <tr>
                <td>Team Fixbil</td>
            </tr>
            <tr>
                <td>
                    <a href='https://fixbil.no'><img src="https://fixbil-v2.vercel.app/_next/static/media/Logo_Fixbil.7c2697d8.png" alt="" width="80px"></a>
                </td>
            </tr>
            <tr>
                <td>
                    <table>
                        <td>
                            <a href='https://fixbil.no'><img src="https://fixbil-v2.vercel.app/_next/static/media/fb.1eae54bf.png" alt="" width="20px"></a>
                        </td>
                        <td><a href="">Følg oss på facebook</a></td>
                    </table>
                </td>
            </tr>
        </table>
`,
    });
};

export default handler;
