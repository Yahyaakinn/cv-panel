const { mailTransporter } = require("../config");

async function sendCVMail(to, pdfBuffer) {
  await mailTransporter.sendMail({
    from: "CV Panel <no-reply@cvpanel.com>",
    to,
    subject: "CV'niz hazır",
    text: "CV dosyanız ektedir.",
    attachments: [
      {
        filename: "cv.pdf",
        content: pdfBuffer,
      },
    ],
  });
}

module.exports = { sendCVMail };