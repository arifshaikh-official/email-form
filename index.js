const express = require('express');
const nodemailer = require('nodemailer');
const path = require('path');

const app = express();


app.use(express.urlencoded({ extended: true }));

app.use(express.static('public'));

app.post('/send-email', async (req, res) => {
    const { name, email, subject, message } = req.body;


    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: 'YOUR_EMAIL@gmail.com',
            pass: 'YOUR_APP_PASSWORD'
        }
    });

    const mailOptions = {
        from: '"Form System" <YOUR_EMAIL@gmail.com>',
        to: email,
        subject: `Form Data: ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`
    };

    try {
        await transporter.sendMail(mailOptions);
        res.send('<h2>Email Sent Successfully!</h2><a href="/">Send another</a>');
    } catch (error) {
        console.error(error);
        res.status(500).send('<h2>Error: Email could not be sent.</h2>');
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
