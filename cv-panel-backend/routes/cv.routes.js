const express = require("express");
const { generateCVPdf } = require("../services/pdf.service");
const { sendCVMail } = require("../services/mail.service");

const router = express.Router();

router.post("/cv", async (req, res) => {
  try {
    const { email, ...cvData } = req.body;

    const pdfBuffer = await generateCVPdf(cvData);
    await sendCVMail(email, pdfBuffer);

    res.json({
      success: true,
      message: "CV mail olarak gönderildi",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Hata oluştu",
    });
  }
});

module.exports = router;