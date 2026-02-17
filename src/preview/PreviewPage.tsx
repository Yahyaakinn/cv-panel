import { useNavigate } from "react-router-dom";
import { useCVStore } from "../store/cv.Store";
import Button from "../components/Button";
import Watermark from "./Watermark";
import TemplateRenderer from "../templates/TemplateRenderer";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export default function PreviewPage() {
  const navigate = useNavigate();
  const isPremium = useCVStore((s) => s.isPremium);

  const handleDownloadClick = async () => {
    const element = document.getElementById("cv-root");
    if (!element) return;

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
    });

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = 210;
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("cv.pdf");
  };

  return (
    <div
      style={{
        padding: 24,
        background: "#f1f5f9",
        minHeight: "100vh",
      }}
    >
      {/* ================= CV ALANI ================= */}
      <div
        id="cv-root"
        style={{
          position: "relative",
          maxWidth: 900,
          margin: "0 auto",
          background: "#ffffff",
          boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
        }}
      >
        {/* 🔥 WATERMARK (şimdilik kapalı test için) */}
        {/* {!isPremium && <Watermark />} */}

        <TemplateRenderer />
      </div>

      {/* ================= BUTONLAR ================= */}
      <div
        style={{
          marginTop: 32,
          display: "flex",
          justifyContent: "center",
          gap: 16,
        }}
      >
        <Button onClick={() => window.print()}>
          PDF Önizleme
        </Button>

        <Button onClick={handleDownloadClick}>
          PDF İndir
        </Button>
      </div>
    </div>
  );
}