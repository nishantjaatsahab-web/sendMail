console.log('hi');
const { sendEmail }= require('../utils/sendEmail');


const sendContactMessage = async (req, res) => {
  try {
    const { name, email, message } = req.body;
    console.log(email)

    if (!email) {
        return res.status(400).json({ message: 'Email is required' });
      }
    //console.log(sendEmail())
    await sendEmail({
      to: email,
      subject: `New Contact Form from ${name}`,
      html: `<p> ${name} <br>${email}</p><p> ${message}</p>`,
    });
   
    res.status(200).json({ success: true, message: 'Email sent!' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Failed to send email.' });
  }
};

module.exports = { sendContactMessage};