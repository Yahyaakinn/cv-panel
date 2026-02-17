const nodemailer = require("nodemailer");
const env = require("./env.config");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: env.MAIL_USER,
    pass: env.MAIL_PASS,
  },
});

module.exports = transporter;