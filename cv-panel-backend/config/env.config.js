require("dotenv").config();

module.exports = {
  PORT: process.env.PORT || 3001,
  MAIL_USER: process.env.MAIL_USER,
  MAIL_PASS: process.env.MAIL_PASS,
};