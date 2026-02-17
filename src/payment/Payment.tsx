import { useState } from "react";
import { startPayment, checkPayment } from "../api/payment.api";

type Status = "idle" | "loading" | "success" | "error";

export default function Payment() {
  const [status, setStatus] = useState<Status>("idle");
  const [paymentId, setPaymentId] = useState<string | null>(null);
  const [message, setMessage] = useState<string>("");

  const handlePayment = async () => {
    try {
      setStatus("loading");
      setMessage("");

      // ödeme başlat
      const result = await startPayment({
        amount: 99,
        currency: "TRY",
        plan: "premium",
      });

      setPaymentId(result.paymentId);
      setMessage("Ödeme başlatıldı, durum kontrol ediliyor…");

      // ödeme durumunu kontrol et
      const statusResult = await checkPayment(result.paymentId);

      if (statusResult.status === "success") {
        setStatus("success");
        setMessage("✅ Ödeme başarılı!");
      } else {
        setStatus("error");
        setMessage("❌ Ödeme başarısız!");
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
      setMessage("Bir hata oluştu");
    }
  };

  return (
    <div style={styles.container}>
      <h2>Ödeme</h2>

      <p>Premium CV indirmek için ödeme yap</p>

      <button
        onClick={handlePayment}
        disabled={status === "loading"}
        style={styles.button}
      >
        {status === "loading" ? "İşleniyor..." : "Ödeme Yap"}
      </button>

      {message && <p style={styles.message}>{message}</p>}

      {paymentId && (
        <small style={{ opacity: 0.6 }}>
          Payment ID: {paymentId}
        </small>
      )}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    maxWidth: 400,
    margin: "50px auto",
    padding: 24,
    borderRadius: 8,
    background: "#111",
    color: "#fff",
    textAlign: "center",
  },
  button: {
    marginTop: 16,
    padding: "10px 16px",
    borderRadius: 6,
    border: "none",
    cursor: "pointer",
    background: "#4f46e5",
    color: "#fff",
    fontSize: 16,
  },
  message: {
    marginTop: 16,
  },
};