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
  { id: "modern", title: "Modern CV", description: "", structure: [] },
  { id: "minimal", title: "Minimal CV", description: "", structure: [] },
  { id: "dark", title: "Dark CV", description: "", structure: [] },
  { id: "elegant", title: "Elegant CV", description: "", structure: [] },
  { id: "creative", title: "Creative CV", description: "", structure: [] },
  { id: "corporate", title: "Corporate CV", description: "", structure: [] },
  { id: "modernPhotoTop", title: "Modern Photo Top", description: "", structure: [] },
  { id: "classic", title: "Classic CV", description: "", structure: [] },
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
            className={template === t.id ? "template-card active" : "template-card"}
            onClick={() => setTemplate(t.id)}
          >
            {/* Kart başlığı */}
            <div className="template-preview">{t.title}</div>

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