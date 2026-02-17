import "./template.css";
import { useNavigate } from "react-router-dom";
import { useCVStore } from "store/cv.Store";

/* ===== TYPES ===== */
type TemplateId =
  | "modern"
  | "minimal"
  | "dark"
  | "elegant"
  | "creative"
  | "corporate"
  | "modernPhotoTop"
  | "classic";

type TemplateItem = {
  id: TemplateId;
  title: string;
  description: string;
  structure: string[];
};

/* ===== DATA ===== */
const templates: TemplateItem[] = [
  {
    id: "modern",
    title: "Modern CV",
    description: "Sol kolon, fotoğraf ve detaylı yapı",
    structure: [
      "Fotoğraf",
      "Kişisel Bilgiler",
      "İş Deneyimi",
      "Eğitim",
      "Beceriler",
    ],
  },
  {
    id: "minimal",
    title: "Minimal CV",
    description: "Tek kolon, sade ve ATS uyumlu",
    structure: ["Başlık", "Deneyim", "Eğitim", "Beceriler"],
  },
  {
    id: "dark",
    title: "Dark CV",
    description: "Koyu tema, modern görünüm",
    structure: ["Fotoğraf", "Deneyim Timeline", "Beceriler"],
  },
  {
    id: "elegant",
    title: "Elegant CV",
    description: "Zarif, klasik ve profesyonel",
    structure: ["Başlık", "Profil", "Deneyim", "Eğitim"],
  },
  {
    id: "creative",
    title: "Creative CV",
    description: "Yaratıcı roller için özgün tasarım",
    structure: ["Büyük başlık", "Serbest alanlar", "Portföy"],
  },
  {
    id: "corporate",
    title: "Corporate CV",
    description: "Kurumsal başvurular için resmi yapı",
    structure: ["Net başlık", "Deneyim", "Yetkinlikler"],
  },
  {
    id: "modernPhotoTop",
    title: "Modern Photo Top",
    description: "Üstte fotoğraf, modern denge",
    structure: ["Üst fotoğraf", "Başlık", "Deneyim"],
  },
  {
    id: "classic",
    title: "Classic CV",
    description: "Geleneksel, sade ve zamansız tasarım",
    structure: ["Başlık", "Deneyim", "Eğitim", "Referanslar"],
  },
];

/* ===== COMPONENT ===== */
export default function Template() {
  const navigate = useNavigate();
  const template = useCVStore((s) => s.template);
  const setTemplate = useCVStore((s) => s.setTemplate);

  return (
    <div className="template-page">
      <h2>Şablon Seç</h2>
      <p className="template-subtitle">
        Seçtiğin şablon CV’nin görünümünü belirler
      </p>

      <div className="template-grid">
        {templates.map((t) => (
          <div
            key={t.id}
            className={
              template === t.id
                ? "template-card active"
                : "template-card"
            }
            onClick={() => setTemplate(t.id)}
          >
            <div className="template-preview">{t.title}</div>

            <h3>{t.title}</h3>
            <p className="template-desc">{t.description}</p>

            <ul className="template-structure">
              {t.structure.map((s) => (
                <li key={s}>• {s}</li>
              ))}
            </ul>

            {template === t.id && (
              <div className="selected-badge">Seçili</div>
            )}
          </div>
        ))}
      </div>

      <div className="template-footer">
        <button
          className="next-btn"
          onClick={() => navigate("/preview")}
        >
          Sonraki adım →
        </button>
      </div>
    </div>
  );
}