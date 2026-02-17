import { create } from "zustand";

/* =======================
   PAYMENT TYPES
======================= */

export type PaymentPlan = "free" | "basic" | "premium";

export type PaymentStatus =
  | "idle"
  | "pending"
  | "success"
  | "failed";

/* =======================
   PAYMENT DATA
======================= */

export interface PaymentData {
  plan: PaymentPlan;
  amount: number;
  paymentId?: string;
  status: PaymentStatus;
}

/* =======================
   STORE STATE
======================= */

export interface PaymentState {
  payment: PaymentData;

  isPremium: boolean;

  startPayment: (plan: PaymentPlan, amount: number) => void;
  paymentSuccess: (paymentId: string) => void;
  paymentFail: () => void;

  resetPayment: () => void;
}

/* =======================
   INITIAL STATE
======================= */

const initialPayment: PaymentData = {
  plan: "free",
  amount: 0,
  status: "idle",
};

/* =======================
   STORE
======================= */

export const usePaymentStore = create<PaymentState>((set) => ({
  payment: initialPayment,
  isPremium: false,

  startPayment: (plan, amount) =>
    set({
      payment: {
        plan,
        amount,
        status: "pending",
      },
    }),

  paymentSuccess: (paymentId) =>
    set((state) => ({
      payment: {
        ...state.payment,
        paymentId,
        status: "success",
      },
      isPremium: state.payment.plan !== "free",
    })),

  paymentFail: () =>
    set((state) => ({
      payment: {
        ...state.payment,
        status: "failed",
      },
      isPremium: false,
    })),

  resetPayment: () =>
    set({
      payment: initialPayment,
      isPremium: false,
    }),
}));