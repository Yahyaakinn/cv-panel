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
    <div className="step-page">
      {/* ===== HEADER ===== */}
      <div className="step-header">
        <h1>Kişisel Bilgiler</h1>

        <div className="stepper">
          <div className="step active">Kişisel</div>
          <div className="line" />
          <div className="step">Deneyimler</div>
          <div className="line" />
          <div className="step">Şablon</div>
        </div>
      </div>

      {/* ===== FORM CARD ===== */}
      <div className="card">
        <h2>Kişisel Bilgiler</h2>

        {/* ================= FOTOĞRAF EKLEME (SADECE EKLENDİ) ================= */}
        <div style={{ marginBottom: 20 }}>
          <label style={{ display: "block", marginBottom: 8 }}>
            Profil Fotoğrafı
          </label>

          <input
            type="file"
            accept="image/*"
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
                border: "2px solid #ddd",
              }}
            />
          )}
        </div>
        {/* =================================================================== */}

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
          onClick={() => navigate("/experience")}
        >
          Sonraki adım →
        </button>
      </div>
    </div>
  );
}