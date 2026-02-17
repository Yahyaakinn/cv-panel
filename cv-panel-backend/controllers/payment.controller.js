const {
  startPaymentService,
} = require("../services/payment.service");

/**
 * Ödeme başlat
 * POST /api/payment
 */
async function startPayment(req, res) {
  try {
    const { amount, plan } = req.body;

    const paymentResult = await startPaymentService({ amount, plan });

    return res.json({
      success: true,
      message: "Ödeme başarılı",
      data: paymentResult,
    });
  } catch (error) {
    console.error("Payment Controller Hatası:", error.message);

    return res.status(400).json({
      success: false,
      message: error.message || "Ödeme sırasında hata oluştu",
    });
  }
}

module.exports = {
  startPayment,
};