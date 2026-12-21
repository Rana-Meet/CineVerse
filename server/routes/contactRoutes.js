
const express = require("express");
const nodemailer = require("nodemailer");

const router = express.Router();

const transporter = nodemailer.createTransport({
    host: process.env.MAIL_HOST,
    port: Number(process.env.MAIL_PORT || 587),
    secure: false,
    auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS
    }
});

router.post("/", async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        if (!name || !email || !subject || !message) {
            return res.status(400).json({
                message: "All fields are required."
            });
        }

        if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
            email.length > 254 ||
            name.length > 100 ||
            subject.length > 200 ||
            message.length > 5000
        ) {
            return res.status(400).json({
                message: "Please enter valid contact details."
            });
        }

        await transporter.sendMail({
            from: `"MovieHub Contact" <${process.env.MAIL_USER}>`,
            to: process.env.CONTACT_EMAIL,
            replyTo: email,
            subject: `MovieHub Contact: ${subject}`,
            text: `
Name: ${name}
Email: ${email}

Message:
${message}
            `
        });

        res.status(200).json({
            message: "Email sent successfully!"
        });

    } catch (error) {
        console.error("Contact email error:", error);

        res.status(500).json({
            message: "Unable to send email. Please try again later."
        });
    }
});

module.exports = router;
