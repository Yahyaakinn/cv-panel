const { generateCVPdf } = require("../services/pdf.service");

/**
 * PDF oluştur ve indir
 * POST /api/pdf
 */
async function generatePdf(req, res) {
  try {
    const cvData = req.body;

    if (!cvData || !cvData.fullName) {
      return res.status(400).json({
        success: false,
        message: "CV verisi eksik",
      });
    }

    const pdfBuffer = await generateCVPdf(cvData);

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      'attachment; filename="cv.pdf"'
    );

    return res.send(pdfBuffer);
  } catch (error) {
    console.error("PDF Controller Hatası:", error);

    return res.status(500).json({
      success: false,
      message: "PDF oluşturulamadı",
    });
  }
}

module.exports = {
  generatePdf,
};