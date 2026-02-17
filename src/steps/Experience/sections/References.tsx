import Section from "components/section";
import { useCVStore } from "store/cv.Store";
import { useNavigate } from "react-router-dom";

export default function Reference() {
  const navigate = useNavigate();

  const {
    references,
    addReference,
    updateReference,
    removeReference,
  } = useCVStore();

  return (
    <div className="step-page">
      <div className="step-header">
        <h1>Referanslar</h1>
        <div className="step-progress">
          <span className="done">Kişisel</span>
          <span className="done">Deneyimler</span>
          <span className="active">Referanslar</span>
        </div>
      </div>

      <div className="content">
        <Section title="Referans Bilgileri">
          <button className="add-btn" onClick={addReference}>
            + Referans Ekle
          </button>

          {references.map((r) => (
            <div className="card" key={r.id}>
              <input
                placeholder="Ad Soyad"
                value={r.name}
                onChange={(e) =>
                  updateReference(r.id, { name: e.target.value })
                }
              />

              <input
                placeholder="Firma / Pozisyon"
                value={r.company}
                onChange={(e) =>
                  updateReference(r.id, { company: e.target.value })
                }
              />

              <input
                placeholder="Telefon / E-posta"
                value={r.contact || ""}
                onChange={(e) =>
                  updateReference(r.id, { contact: e.target.value })
                }
              />

              <button
                className="delete-btn"
                onClick={() => removeReference(r.id)}
              >
                Sil
              </button>
            </div>
          ))}
        </Section>
      </div>

      <div className="footer-nav">
        <button onClick={() => navigate(-1)}>← Önceki</button>
        <button className="next-btn" onClick={() => navigate("/template")}>
          Sonraki →
        </button>
      </div>
    </div>
  );
}