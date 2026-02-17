/**
 * Ödeme başlatma servisi
 */
async function startPaymentService({ amount, plan }) {
  if (!amount || !plan) {
    throw new Error("Ödeme bilgileri eksik");
  }

  // MOCK ÖDEME
  // Gerçek iyzico entegrasyonu burada olacak
  const paymentResult = {
    paymentId: Date.now().toString(),
    status: "success",
    amount,
    plan,
    createdAt: new Date().toISOString(),
  };

  return paymentResult;
}

/**
 * Ödeme doğrulama (ileride webhook)
 */
function verifyPayment(paymentResult) {
  return paymentResult && paymentResult.status === "success";
}

module.exports = {
  startPaymentService,
  verifyPayment,
};