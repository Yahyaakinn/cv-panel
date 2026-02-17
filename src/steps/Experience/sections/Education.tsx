import Section from "components/section";
import { useCVStore } from "store/cv.Store";

export default function Education() {
  const {
    education,
    addEducation,
    updateEducation,
    removeEducation,
  } = useCVStore();

  return (
    <div className="step-page">
      {/* ===== HEADER ===== */}
      <div className="step-header">
        <h1>Eğitim Bilgilerim</h1>
      </div>

      <div className="content">
        <Section title="Eğitim">
          <button className="add-btn" onClick={addEducation}>
            + Eğitim Ekle
          </button>

          {education.map((e) => (
            <div className="card" key={e.id}>
              {/* OKUL */}
              <input
                placeholder="Okul / Üniversite"
                value={e.school}
                onChange={(ev) =>
                  updateEducation(e.id, {
                    school: ev.target.value,
                  })
                }
              />

              {/* BÖLÜM */}
              <input
                placeholder="Bölüm"
                value={e.department}
                onChange={(ev) =>
                  updateEducation(e.id, {
                    department: ev.target.value,
                  })
                }
              />

              {/* TARİHLER */}
              <div style={{ display: "flex", gap: 12 }}>
                <div style={{ flex: 1 }}>
                  <label>Başlangıç Tarihi</label>
                  <input
                    type="month"
                    value={e.startDate}
                    onChange={(ev) =>
                      updateEducation(e.id, {
                        startDate: ev.target.value,
                      })
                    }
                  />
                </div>

                <div style={{ flex: 1 }}>
                  <label>Bitiş Tarihi</label>
                  <input
                    type="month"
                    value={e.endDate}
                    onChange={(ev) =>
                      updateEducation(e.id, {
                        endDate: ev.target.value,
                      })
                    }
                  />
                </div>
              </div>

              {/* AÇIKLAMA */}
              <textarea
                placeholder="Açıklama (opsiyonel)"
                value={e.description || ""}
                onChange={(ev) =>
                  updateEducation(e.id, {
                    description: ev.target.value,
                  })
                }
              />

              {/* SİL */}
              <button
                className="delete-btn"
                onClick={() => removeEducation(e.id)}
              >
                Sil
              </button>
            </div>
          ))}
        </Section>
      </div>
    </div>
  );
}