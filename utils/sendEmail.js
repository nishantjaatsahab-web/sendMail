// utils/sendEmail.js

const nodemailer = require('nodemailer');

const sendEmail = async (options) => {
    console.log('hi');
  // Create transporter
  const transporter = nodemailer.createTransport({
    service: 'Gmail', // or 'Outlook', 'Yahoo', etc.
    auth: {
      user: process.env.EMAIL_USER, // your email
      pass: process.env.EMAIL_PASS, // your app password
    },
  });

  // Email options
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: options.to,
    subject: options.subject,
    html: options.html, // or use text: 'Your plain text'
  };

 console.log('📨 mailOptions:', mailOptions);
  // Send email
  await transporter.sendMail(mailOptions);
};

module.exports = {sendEmail};
