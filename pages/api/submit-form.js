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
        noen,
    } = body;
    let workshopEmail = "";
    if (workshop == "fixbil-arna") {
        workshopEmail = "arna@fixbil.no";
    } else if (workshop == "fixbil-damsgaard-karosseri") {
        workshopEmail = "damsgaardkarosseri@fixbil.no";
    } else if (workshop == "fixbil-fana-bilverksted") {
        workshopEmail = "fana@fixbil.no";
    } else if (workshop == "fana-dekksenter") {
        workshopEmail = "fanadekk@fixbil.no";
    } else if (workshop == "fixbil-knarvik") {
        workshopEmail = "knarvik@fixbil.no";
    } else if (workshop == "fixbil-landas") {
        workshopEmail = "landaas@fixbil.no";
    } else if (workshop == "fixbil-mollendalsveien") {
        workshopEmail = "hartveit@fixbil.no";
    } else if (workshop == "fixbil-nesttun") {
        workshopEmail = "nesttun@fixbil.no";
    } else if (workshop == "fixbil-olsvik") {
        workshopEmail = "olsvik@fixbil.no";
    } else if (workshop == "fixbil-sotra") {
        workshopEmail = "sotra@fixbil.no";
    } else if (workshop == "fana-dekksenter") {
        workshopEmail = "fanadekk@fixbil.no";
    } else if (workshop == "fixbil-asane") {
        workshopEmail = "asane@fixbil.no";
    }
    const servicesLi1 = services.map((service) => `<li>${service}</li>`);
    const servicesLi = servicesLi1.join("");

    await transporter.sendMail({
        from: "Fixbil Web <no-reply@fixbil.no>",
        to: ["post@netmark.no", workshopEmail],
        replyTo: email,
        subject: `Bestillingsskjema ${licensePlate} ${fullName}`,
        html: `<table border="0"
        cellpadding="0"
        cellspacing="0"
        height="100%"
        width="100%" style="background-color: #F8F8F8; padding-top: 60px;">
        <tbody>
            <tr>
                <td align="center"
                    valign="top">
                    <font color="#888888">
                    </font>
                    <table border="0"
                        cellpadding="0"
                        cellspacing="0"
                        width="600"
                        style="background-color:#ffffff;border:1px solid #eee;margin-bottom:25px">
                        <tbody>
                            <tr>
                                <td align="center"
                                    valign="top">
                                    <table border="0"
                                        cellpadding="0"
                                        cellspacing="0"
                                        width="600">
                                        <tbody>
                                            <tr>
                                                <td valign="top"
                                                    style="background-color:#ffffff">
                                                    <table border="0"
                                                        cellpadding="20"
                                                        cellspacing="0"
                                                        width="100%">
                                                        <tbody>
                                                            <tr>
                                                                <td valign="top"
                                                                    style="padding:20px 20px">
                                                                    <div
                                                                        style="color:#555555;font-family:Helvetica Neue,Helvetica,Roboto,Arial,sans-serif;font-size:14px;line-height:170%;text-align:left">
                                                                        <p style="margin:0 0 20px"></p>
                                                                        <table width="600"
                                                                            cellpadding="0"
                                                                            cellspacing="0">
                                                                            <tbody>
                                                                                <tr>
                                                                                    <th style="padding:6px 12px;background-color:#f8f8f8;text-align:left"><strong>Skiltnummer</strong></th>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td style="padding:6px 12px 12px 12px;white-space:pre-line">${licensePlate}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <th style="padding:6px 12px;background-color:#f8f8f8;text-align:left"><strong>Navn</strong></th>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td style="padding:6px 12px 12px 12px;white-space:pre-line">${fullName}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <th style="padding:6px 12px;background-color:#f8f8f8;text-align:left"><strong>Velg avdeling</strong></th>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td style="padding:6px 12px 12px 12px;white-space:pre-line">${workshop}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <th style="padding:6px 12px;background-color:#f8f8f8;text-align:left"><strong>Telefon</strong></th>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td style="padding:6px 12px 12px 12px;white-space:pre-line">${telefon}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <th style="padding:6px 12px;background-color:#f8f8f8;text-align:left"><strong>Mail</strong></th>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td style="padding:6px 12px 12px 12px;white-space:pre-line"><a href="mailto:${email}"
                                                                                            target="_blank">${email}</a></td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <th style="padding:6px 12px;background-color:#f8f8f8;text-align:left"><strong>Dato</strong></th>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td style="padding:6px 12px 12px 12px;white-space:pre-line">${date}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <th style="padding:6px 12px;background-color:#f8f8f8;text-align:left"><strong>Velg service</strong></th>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td style="padding:6px 12px 12px 12px;white-space:pre-line">
                                                                                        <ul style="white-space:normal">
                                                                                        ${servicesLi}
                                                                                        </ul>
                                                                                    </td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <th style="padding:6px 12px;background-color:#f8f8f8;text-align:left"><strong>Kommenter</strong></th>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td style="padding:6px 12px 12px 12px;white-space:pre-line"><span style="white-space:pre-line">${message}</span></td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <th style="padding:6px 12px;background-color:#f8f8f8;text-align:left"><strong>Noen beskjed til oss?</strong></th>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td style="padding:6px 12px 12px 12px;white-space:pre-line"><span style="white-space:pre-line">${noen}</span></td>
                                                                                </tr>
                                                                            </tbody>
                                                                        </table>
                                                                    </div>
                                                                </td>
                                                            </tr>
                                                        </tbody>
                                                    </table>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                    <font color="#888888">
                        <table border="0"
                            cellpadding="10"
                            cellspacing="0"
                            width="600">
                            <tbody>
                                <tr>
                                    <td valign="top"
                                        style="padding:0">
                                        <table border="0"
                                            cellpadding="10"
                                            cellspacing="0"
                                            width="100%">
                                            <tbody>
                                                <tr>
                                                    <td colspan="2"
                                                        valign="middle"
                                                        style="padding:0 48px 48px 48px;border:0;color:#999;font-family:Arial;font-size:12px;line-height:125%;text-align:center">
                                                        <span>© <span class="il">Fixbil</span>. </span>
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </font>
                </td>
            </tr>
        </tbody>
    </table>`,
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
        imgbase64,
    } = body;
    let workshopEmail = "";
    if (workshop == "fixbil-arna") {
        workshopEmail = "arna@fixbil.no";
    } else if (workshop == "fixbil-damsgaard-karosseri") {
        workshopEmail = "damsgaardkarosseri@fixbil.no";
    } else if (workshop == "fixbil-fana-bilverksted") {
        workshopEmail = "fana@fixbil.no";
    } else if (workshop == "fana-dekksenter") {
        workshopEmail = "fanadekk@fixbil.no";
    } else if (workshop == "fixbil-knarvik") {
        workshopEmail = "knarvik@fixbil.no";
    } else if (workshop == "fixbil-landas") {
        workshopEmail = "landaas@fixbil.no";
    } else if (workshop == "fixbil-mollendalsveien") {
        workshopEmail = "hartveit@fixbil.no";
    } else if (workshop == "fixbil-nesttun") {
        workshopEmail = "nesttun@fixbil.no";
    } else if (workshop == "fixbil-olsvik") {
        workshopEmail = "olsvik@fixbil.no";
    } else if (workshop == "fixbil-sotra") {
        workshopEmail = "sotra@fixbil.no";
    } else if (workshop == "fana-dekksenter") {
        workshopEmail = "fanadekk@fixbil.no";
    } else if (workshop == "fixbil-asane") {
        workshopEmail = "asane@fixbil.no";
    }
    await transporter.sendMail({
        from: "Fixbil Web <no-reply@fixbil.no>",
        to: ["post@netmark.no", workshopEmail],
        replyTo: email,
        subject: `Pristilbud - ${fullName}`,
        text: `
Name: ${fullName}
Phone: ${telefon}
Distance: ${distance}
License plate number: ${licensePlate}
Workshop: ${workshop}
Email: ${email}
Registration Correct Confirmation: ${agreedRegCorrect && "Agreed"}
Agreed with TOC: ${agreedTOC}
Message:
${message}
`,
        attachments: [
            {
                path: imgbase64,
            },
        ],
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
    await transporter.sendMail({
        from: "Fixbil Web <no-reply@fixbil.no>",
        to: email,
        subject: `Fixbil.no - Takk for at du ønsker et pristilbud fra oss`,
        html: `
        <table style="width:100%;">
            <tr>
                <td>
                    Hei,
                </td>
            </tr>
            <tr>
                <td style="padding-top:16px;">Takk for at du ønsker et pristilbud fra oss<br>
                Vi skal nå se på din henvendelse og kontakter deg så snart som mulig.</td>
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
        replyTo: email,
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
                <td style="padding-top:16px;">Takk for at du kontakter oss.<br>
                En av våre kolleger vil kontakte deg så snart som mulig.</td>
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
    const { date, licensePlate, telefon, email, services, message, workshop } = body;
    const servicesLi1 = services.map(service => `<li>${service}</li>`)
    const servicesLi = servicesLi1.join('')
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
        to: ["post@netmark.no", workshopEmail],
        replyTo: email,
        subject: `HERO Bestillingsskjema ${licensePlate}`,
        html: `<table border="0"
        cellpadding="0"
        cellspacing="0"
        height="100%"
        width="100%" style="background-color: #F8F8F8; padding-top: 60px;">
        <tbody>
            <tr>
                <td align="center"
                    valign="top">
                    <font color="#888888">
                    </font>
                    <table border="0"
                        cellpadding="0"
                        cellspacing="0"
                        width="600"
                        style="background-color:#ffffff;border:1px solid #eee;margin-bottom:25px">
                        <tbody>
                            <tr>
                                <td align="center"
                                    valign="top">
                                    <table border="0"
                                        cellpadding="0"
                                        cellspacing="0"
                                        width="600">
                                        <tbody>
                                            <tr>
                                                <td valign="top"
                                                    style="background-color:#ffffff">
                                                    <table border="0"
                                                        cellpadding="20"
                                                        cellspacing="0"
                                                        width="100%">
                                                        <tbody>
                                                            <tr>
                                                                <td valign="top"
                                                                    style="padding:20px 20px">
                                                                    <div
                                                                        style="color:#555555;font-family:Helvetica Neue,Helvetica,Roboto,Arial,sans-serif;font-size:14px;line-height:170%;text-align:left">
                                                                        <p style="margin:0 0 20px"></p>
                                                                        <table width="600"
                                                                            cellpadding="0"
                                                                            cellspacing="0">
                                                                            <tbody>
                                                                                <tr>
                                                                                    <th style="padding:6px 12px;background-color:#f8f8f8;text-align:left"><strong>Skiltnummer</strong></th>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td style="padding:6px 12px 12px 12px;white-space:pre-line">${licensePlate}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <th style="padding:6px 12px;background-color:#f8f8f8;text-align:left"><strong>Velg avdeling</strong></th>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td style="padding:6px 12px 12px 12px;white-space:pre-line">${workshop}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <th style="padding:6px 12px;background-color:#f8f8f8;text-align:left"><strong>Telefon</strong></th>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td style="padding:6px 12px 12px 12px;white-space:pre-line">${telefon}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <th style="padding:6px 12px;background-color:#f8f8f8;text-align:left"><strong>Mail</strong></th>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td style="padding:6px 12px 12px 12px;white-space:pre-line"><a href="mailto:${email}"
                                                                                            target="_blank">${email}</a></td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <th style="padding:6px 12px;background-color:#f8f8f8;text-align:left"><strong>Dato</strong></th>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td style="padding:6px 12px 12px 12px;white-space:pre-line">${date}</td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <th style="padding:6px 12px;background-color:#f8f8f8;text-align:left"><strong>Velg service</strong></th>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td style="padding:6px 12px 12px 12px;white-space:pre-line">
                                                                                        <ul style="white-space:normal">
                                                                                        ${servicesLi}
                                                                                        </ul>
                                                                                    </td>
                                                                                </tr>
                                                                                <tr>
                                                                                    <th style="padding:6px 12px;background-color:#f8f8f8;text-align:left"><strong>Kommenter</strong></th>
                                                                                </tr>
                                                                                <tr>
                                                                                    <td style="padding:6px 12px 12px 12px;white-space:pre-line"><span style="white-space:pre-line">${message}</span></td>
                                                                                </tr>
                                                                            </tbody>
                                                                        </table>
                                                                    </div>
                                                                </td>
                                                            </tr>
                                                        </tbody>
                                                    </table>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                    <font color="#888888">
                        <table border="0"
                            cellpadding="10"
                            cellspacing="0"
                            width="600">
                            <tbody>
                                <tr>
                                    <td valign="top"
                                        style="padding:0">
                                        <table border="0"
                                            cellpadding="10"
                                            cellspacing="0"
                                            width="100%">
                                            <tbody>
                                                <tr>
                                                    <td colspan="2"
                                                        valign="middle"
                                                        style="padding:0 48px 48px 48px;border:0;color:#999;font-family:Arial;font-size:12px;line-height:125%;text-align:center">
                                                        <span>© <span class="il">Fixbil</span>. </span>
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </font>
                </td>
            </tr>
        </tbody>
    </table>`,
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
