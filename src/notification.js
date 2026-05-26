const config = require('./config');

async function sendEmail(to, subject, body) {
  console.log(`[Email] To: ${to} | Subject: ${subject}`);
  // TODO: integrate with SendGrid/SES
}

async function sendSMS(phone, message) {
  console.log(`[SMS] To: ${phone} | Message: ${message}`);
  // TODO: integrate with Twilio
}

module.exports = { sendEmail, sendSMS };
