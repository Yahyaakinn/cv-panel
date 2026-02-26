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
    try {
      const element = document.getElementById("cv-root");
      if (!element) return;

      const canvas = await html2canvas(element, {
        scale: 3, // yüksek kalite
        useCORS: true,
        scrollY: -window.scrollY,
        backgroundColor: "#ffffff",
      });

      const imgData = canvas.toDataURL("image/png");

      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = 210;
      const pdfHeight = 297;

      const imgWidth = pdfWidth;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      let heightLeft = imgHeight;
      let position = 0;

      // İlk sayfa
      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pdfHeight;

      // Ek sayfalar
      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pdfHeight;
      }

      // Premium değilse watermark bas
      if (!isPremium) {
        pdf.setTextColor(200, 200, 200);
        pdf.setFontSize(40);
        pdf.text("CVWizard", 105, 150, {
          align: "center",
          angle: 45,
        });
      }

      pdf.save("cv.pdf");
    } catch (error) {
      console.error("PDF oluşturma hatası:", error);
      alert("PDF oluşturulurken hata oluştu.");
    }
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
        {/* Premium değilse görsel watermark */}
        {!isPremium && <Watermark />}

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