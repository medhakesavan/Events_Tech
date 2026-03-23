const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: process.env.EMAIL_SERVICE || 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

const sendRSVPEmail = async (to, event, ticket) => {
    const mailOptions = {
        from: '"Evently" <no-reply@evently.com>',
        to: to,
        subject: `Ticket Confirmed: ${event.title}`,
        html: `
            <div style="font-family: sans-serif; background: #0a0a0c; color: #fff; padding: 40px; border-radius: 12px;">
                <h1 style="color: #833ab4;">You're going to ${event.title}!</h1>
                <p>Hi there,</p>
                <p>Your RSVP for <strong>${event.title}</strong> has been confirmed.</p>
                <div style="background: rgba(255,255,255,0.05); padding: 20px; border-radius: 8px; border-left: 4px solid #fd1d1d; margin: 20px 0;">
                    <p><strong>Date:</strong> ${new Date(event.date).toDateString()}</p>
                    <p><strong>Time:</strong> ${event.time}</p>
                    <p><strong>Location:</strong> ${event.isOnline ? 'Online' : event.location}</p>
                    <p><strong>Ticket ID:</strong> ${ticket.ticketId}</p>
                </div>
                <p>Show your QR code at the entrance (found in your dashboard).</p>
                <br />
                <p>See you there!</p>
                <p>- The Evently Team</p>
            </div>
        `
    };

    try {
        await transporter.sendMail(mailOptions);
    } catch (error) {
        console.error('Email failed to send', error);
    }
};

module.exports = { sendRSVPEmail };
