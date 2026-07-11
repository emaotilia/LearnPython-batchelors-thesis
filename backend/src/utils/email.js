import nodemailer from 'nodemailer';

const sendEmail = async (listTo, subject, text, html = '') => {
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.MAIL_USERNAME,
            pass: process.env.MAIL_PASSWORD,
        },
    });

    await transporter.sendMail({
        from: `${process.env.MAIL_APP} <${process.env.MAIL_USERNAME}>`,
        to: listTo.join(', '),
        subject: subject,
        text: text,
        html: html
    });
}

export const sendActivationEmail = async (listTo, token) => {
    sendEmail(
        Array.isArray(listTo) ? listTo : [listTo],
        `[${process.env.MAIL_APP}] Activare cont student`,
        `Pentru a putea activa contul de student poti folosi link-ul urmator http://localhost:5173/activare?token=${token}`
    )
}

export const sendForgotPasswordEmail = async (listTo, randomPassword) => {
    sendEmail(
        Array.isArray(listTo) ? listTo : [listTo],
        `[${process.env.MAIL_APP}] Uitare parola`,
        `Acest email a fost trimis in urma cererii cu privire la uitarea parolei\n
        Parola noua este: ${randomPassword}\n
        Parola poate fi schimbata oricand din sectiunea detalii cont -> schimbare parola din cadrul aplicatiei`
    )
}