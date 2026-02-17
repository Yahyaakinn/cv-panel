import api from "./api";

/* =========================
   TYPES
========================= */

export interface PaymentRequest {
  amount: number;
  currency: "TRY" | "USD" | "EUR";
  plan: "free" | "premium";
}

export interface PaymentResult {
  paymentId: string;
  status: "pending" | "success" | "failed";
  amount: number;
  currency: string;
}

/* =========================
   START PAYMENT
========================= */

export async function startPayment(
  payload: PaymentRequest
): Promise<PaymentResult> {
  const res = await api.post<{
    success: boolean;
    data: PaymentResult;
  }>("/payment", payload);

  return res.data.data;
}

/* =========================
   CHECK PAYMENT STATUS
========================= */

export async function checkPayment(
  paymentId: string
): Promise<PaymentResult> {
  const res = await api.get<{
    success: boolean;
    data: PaymentResult;
  }>('/payment/{paymentId}');

  return res.data.data;
}