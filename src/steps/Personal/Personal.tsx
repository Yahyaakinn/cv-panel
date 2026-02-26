import { useNavigate } from "react-router-dom";
import Input from "../../components/Input";
import { useCVStore } from "../../store/cv.Store";
import React from "react";

export default function Personal() {
  const navigate = useNavigate();
  const { personal, setPersonal } = useCVStore();

  const onChange =
    (field: keyof typeof personal) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setPersonal({
        ...personal,
        [field]: e.target.value,
      });
    };

  return (
    <div className="personal-page">
      {/* ===== HEADER ===== */}
      <div className="step-header" style={{ background: "#e0f2fe", color: "#0369a1", padding: "40px 0 60px" }}>
        <h1>Kişisel Bilgiler</h1>

        <div className="stepper">
          <div className="step active" style={{ background: "#6366f1", color: "#fff" }}>Kişisel</div>
          <div className="line" style={{ background: "rgba(99, 102, 241, 0.4)" }} />
          <div className="step" style={{ background: "#bfdbfe", color: "#1e3a8a" }}>Deneyimler</div>
          <div className="line" style={{ background: "rgba(99, 102, 241, 0.2)" }} />
          <div className="step" style={{ background: "#bfdbfe", color: "#1e3a8a" }}>Şablon</div>
        </div>
      </div>

      {/* ===== FORM CARD ===== */}
      <div className="personal-card" style={{ background: "#ffffff", color: "#111827" }}>
        <h2 style={{ color: "#111827" }}>Kişisel Bilgiler</h2>

        {/* ================= FOTOĞRAF EKLEME ================= */}
        <div style={{ marginBottom: 20 }}>
          <label style={{ display: "block", marginBottom: 8, color: "#6b7280" }}>
            Profil Fotoğrafı
          </label>

          <input
            type="file"
            accept="image/*"
            style={{ background: "#f9fafb", borderColor: "#d1d5db", color: "#111827" }}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (!file) return;

              const reader = new FileReader();
              reader.onloadend = () => {
                setPersonal({
                  ...personal,
                  photo: reader.result as string,
                });
              };
              reader.readAsDataURL(file);
            }}
          />

          {personal.photo && (
            <img
              src={personal.photo}
              alt="Profil"
              style={{
                width: 120,
                height: 120,
                objectFit: "cover",
                borderRadius: "50%",
                marginTop: 12,
                border: "3px solid #6366f1",
                transition: "transform 0.3s, box-shadow 0.3s",
              }}
              onMouseOver={(e) => {
                (e.currentTarget as HTMLImageElement).style.transform =
                  "scale(1.05)";
                (e.currentTarget as HTMLImageElement).style.boxShadow =
                  "0 6px 18px rgba(99, 102, 241, 0.25)";
              }}
              onMouseOut={(e) => {
                (e.currentTarget as HTMLImageElement).style.transform =
                  "scale(1)";
                (e.currentTarget as HTMLImageElement).style.boxShadow =
                  "none";
              }}
            />
          )}
        </div>

        {/* ===== INPUT GRID ===== */}
        <div className="grid-2">
          <Input
            label="İsim *"
            value={personal.fullName}
            onChange={onChange("fullName")}
          />
          <Input
            label="Soy isim *"
            value={personal.lastName}
            onChange={onChange("lastName")}
          />
        </div>

        <div className="grid-2">
          <Input
            label="E-posta adresi *"
            value={personal.email}
            onChange={onChange("email")}
          />
          <Input
            label="Telefon numarası"
            value={personal.phone}
            onChange={onChange("phone")}
          />
        </div>

        <Input
          label="Adres"
          value={personal.address}
          onChange={onChange("address")}
        />
      </div>

      {/* ===== FOOTER ===== */}
      <div className="footer-nav">
        <button
          className="next-btn"
          style={{
            background: "linear-gradient(135deg, #6366f1, #06b6d4)",
            color: "#ffffff",
            padding: "16px 28px",
            borderRadius: 8,
          }}
          onClick={() => navigate("/experience")}
        >
          Sonraki adım →
        </button>
      </div>
    </div>
  );
}