const express = require('express')
const router = express.Router();
const sendmail = require('../controllers/sendMail')
router.route('/sendmail').post(sendmail.sendContactMessage);
console.log('ijij')


 module.exports =  router;