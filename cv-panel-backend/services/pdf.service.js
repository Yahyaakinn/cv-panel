const PDFDocument = require("pdfkit");

function generateCVPdf(cvData) {
  return new Promise((resolve) => {
    const doc = new PDFDocument();
    const buffers = [];

    doc.on("data", buffers.push.bind(buffers));
    doc.on("end", () => {
      resolve(Buffer.concat(buffers));
    });

    doc.fontSize(20).text(cvData.fullName);
    doc.moveDown();
    doc.fontSize(14).text(cvData.title);
    doc.moveDown();
    doc.fontSize(12).text(cvData.email);
    doc.text(cvData.phone);

    doc.end();
  });
}

module.exports = { generateCVPdf };