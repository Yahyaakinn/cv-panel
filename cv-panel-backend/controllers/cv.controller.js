const { generateCVPdf } = require("../services/pdf.service");
const { sendCVMail } = require("../services/mail.service");

/**
 * CV oluştur + mail gönder
 * POST /api/cv
 */
async function createAndSendCV(req, res) {
  try {
    console.log("Gelen CV verisi:");
    console.log(req.body);

    const { email, ...cvData } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email alanı zorunlu",
      });
    }

    // PDF oluştur
    const pdfBuffer = await generateCVPdf(cvData);

    // Mail gönder
    await sendCVMail(email, pdfBuffer);

    return res.json({
      success: true,
      message: "CV başarıyla oluşturuldu ve mail olarak gönderildi",
    });
  } catch (error) {
    console.error("CV Controller Hatası:", error);

    return res.status(500).json({
      success: false,
      message: "CV oluşturulurken hata oluştu",
    });
  }
}

module.exports = {
  createAndSendCV,
};