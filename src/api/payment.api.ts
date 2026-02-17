import api from "./api";

/* =======================
   TYPES
======================= */

export type Currency = "TRY" | "USD" | "EUR";
export type PlanType = "free" | "premium";

export interface PaymentRequest {
  amount: number;
  currency: Currency;
  plan: PlanType;
}

export interface PaymentResult {
  paymentId: string;
  status: "pending" | "success" | "failed";
  amount: number;
  currency: Currency;
  plan: PlanType;
}

interface ApiResponse<T> {
  success: boolean;
  data: T;
}

/* =======================
   START PAYMENT
======================= */

export async function startPayment(
  payload: PaymentRequest
): Promise<PaymentResult> {
  const res = await api.post<ApiResponse<PaymentResult>>(
    "/payment",
    payload
  );

  return res.data.data;
}

/* =======================
   CHECK PAYMENT STATUS
======================= */

export async function checkPayment(
  paymentId: string
): Promise<PaymentResult> {
  const res = await api.get<ApiResponse<PaymentResult>>(
    '/payment/{paymentId}'
  );

  return res.data.data;
}