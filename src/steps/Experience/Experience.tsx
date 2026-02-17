import Section from "components/section";
import { useCVStore } from "store/cv.Store";
import { useNavigate } from "react-router-dom";

export default function Experience() {
  const navigate = useNavigate();

  const {
    experience,
    addExperience,
    updateExperience,
    removeExperience,

    about,
    setAbout,

    skills,
    setSkills,

    languages,
    setLanguages,

    certificates,
    addCertificate,
    updateCertificate,
    removeCertificate,

    projects,
    addProject,
    updateProject,
    removeProject,

    portfolio,
    addPortfolio,
    updatePortfolio,
    removePortfolio,

    references,
    addReference,
    updateReference,
    removeReference,

    drivingLicense,
    setDrivingLicense,

    preferences,
    setPreferences,

    extras,
    addExtra,
    updateExtra,
    removeExtra,

    education,
    addEducation,
    updateEducation,
    removeEducation,
  } = useCVStore();

  return (
    <div className="step-page">
      <div className="step-header">
        <h1>Deneyimlerim</h1>
        <div className="step-progress">
          <span className="done">Kişisel</span>
          <span className="active">Deneyimler</span>
          <span>Şablon</span>
        </div>
      </div>

      <div className="content">
        <Section title="Profil">
          <textarea
            placeholder="Kendinizi kısaca tanıtın..."
            value={about}
            onChange={(e) => setAbout(e.target.value)}
          />
        </Section>

        {/* ================== EĞİTİM ================== */}
        <Section title="Eğitim">
          <button className="add-btn" onClick={addEducation}>
            + Eğitim Ekle
          </button>

          {education.map((e) => (
            <div className="card" key={e.id}>
              <input
                placeholder="Okul Adı"
                value={e.school}
                onChange={(ev) =>
                  updateEducation(e.id, { school: ev.target.value })
                }
              />

              <input
                placeholder="Bölüm"
                value={e.department}
                onChange={(ev) =>
                  updateEducation(e.id, { department: ev.target.value })
                }
              />

              <div style={{ display: "flex", gap: 12 }}>
                <input
                  type="month"
                  value={e.startDate}
                  onChange={(ev) =>
                    updateEducation(e.id, { startDate: ev.target.value })
                  }
                />
                <input
                  type="month"
                  value={e.endDate}
                  onChange={(ev) =>
                    updateEducation(e.id, { endDate: ev.target.value })
                  }
                />
              </div>

              <input
                placeholder="Diploma Notu"
                value={e.diplomaGrade || ""}
                onChange={(ev) =>
                  updateEducation(e.id, { diplomaGrade: ev.target.value })
                }
              />

              <button
                className="delete-btn"
                onClick={() => removeEducation(e.id)}
              >
                Sil
              </button>
            </div>
          ))}
        </Section>
        {/* ============================================= */}

        <Section title="İş Deneyimi">
          <button className="add-btn" onClick={addExperience}>
            + İş Deneyimi Ekle
          </button>

          {experience.map((e) => {
            const isCurrent = e.endDate === "present";

            return (
              <div className="card" key={e.id}>
                <input
                  placeholder="Firma"
                  value={e.company}
                  onChange={(ev) =>
                    updateExperience(e.id, { company: ev.target.value })
                  }
                />

                <input
                  placeholder="Pozisyon"
                  value={e.position}
                  onChange={(ev) =>
                    updateExperience(e.id, { position: ev.target.value })
                  }
                />

                <div style={{ display: "flex", gap: 12 }}>
                  <input
                    type="month"
                    value={e.startDate}
                    onChange={(ev) =>
                      updateExperience(e.id, {
                        startDate: ev.target.value,
                      })
                    }
                  />
                  {!isCurrent && (
                    <input
                      type="month"
                      value={e.endDate}
                      onChange={(ev) =>
                        updateExperience(e.id, {
                          endDate: ev.target.value,
                        })
                      }
                    />
                  )}
                </div>

                <label>
                  <input
                    type="checkbox"
                    checked={isCurrent}
                    onChange={(ev) =>
                      updateExperience(e.id, {
                        endDate: ev.target.checked ? "present" : "",
                      })
                    }
                  />{" "}
                  Devam ediyor
                </label>

                <textarea
                  placeholder="Açıklama"
                  value={e.description}
                  onChange={(ev) =>
                    updateExperience(e.id, {
                      description: ev.target.value,
                    })
                  }
                />

                <button
                  className="delete-btn"
                  onClick={() => removeExperience(e.id)}
                >
                  Sil
                </button>
              </div>
            );
          })}
        </Section>

        <Section title="Beceriler">
          <input
            placeholder="React, TypeScript, UI Design"
            value={skills.join(", ")}
            onChange={(e) =>
              setSkills(
                e.target.value
                  .split(",")
                  .map((s) => s.trim())
                  .filter(Boolean)
              )
            }
          />
        </Section>

        <Section title="Diller">
          <input
            placeholder="İngilizce, Almanca..."
            value={languages.join(", ")}
            onChange={(e) =>
              setLanguages(
                e.target.value
                  .split(",")
                  .map((s) => s.trim())
                  .filter(Boolean)
              )
            }
          />
        </Section>

        <Section title="Sertifikalar">
          <button className="add-btn" onClick={addCertificate}>
            + Sertifika Ekle
          </button>

          {certificates.map((c) => (
            <div className="card" key={c.id}>
              <input
                placeholder="Sertifika Adı"
                value={c.title}
                onChange={(e) =>
                  updateCertificate(c.id, { title: e.target.value })
                }
              />
              <input
                placeholder="Kurum"
                value={c.organization || ""}
                onChange={(e) =>
                  updateCertificate(c.id, { organization: e.target.value })
                }
              />
              <input
                placeholder="Yıl"
                value={c.year || ""}
                onChange={(e) =>
                  updateCertificate(c.id, { year: e.target.value })
                }
              />
              <button
                className="delete-btn"
                onClick={() => removeCertificate(c.id)}
              >
                Sil
              </button>
            </div>
          ))}
        </Section>

        <Section title="Projeler">
          <button className="add-btn" onClick={addProject}>
            + Proje Ekle
          </button>

          {projects.map((p) => (
            <div className="card" key={p.id}>
              <input
                placeholder="Proje Adı"
                value={p.name}
                onChange={(e) =>
                  updateProject(p.id, { name: e.target.value })
                }
              />
              <textarea
                placeholder="Açıklama"
                value={p.description}
                onChange={(e) =>
                  updateProject(p.id, { description: e.target.value })
                }
              />
              <input
                placeholder="Link"
                value={p.link || ""}
                onChange={(e) =>
                  updateProject(p.id, { link: e.target.value })
                }
              />
              <button
                className="delete-btn"
                onClick={() => removeProject(p.id)}
              >
                Sil
              </button>
            </div>
          ))}
        </Section>

        <Section title="Portföy">
          <button className="add-btn" onClick={addPortfolio}>
            + Portföy Ekle
          </button>

          {portfolio.map((p) => (
            <div className="card" key={p.id}>
              <input
                placeholder="Başlık"
                value={p.title}
                onChange={(e) =>
                  updatePortfolio(p.id, { title: e.target.value })
                }
              />
              <input
                placeholder="URL"
                value={p.url}
                onChange={(e) =>
                  updatePortfolio(p.id, { url: e.target.value })
                }
              />
              <button
                className="delete-btn"
                onClick={() => removePortfolio(p.id)}
              >
                Sil
              </button>
            </div>
          ))}
        </Section>

        <Section title="Referanslar">
          <button className="add-btn" onClick={addReference}>
            + Referans Ekle
          </button>

          {references.map((r) => (
            <div className="card" key={r.id}>
              <input
                placeholder="İsim"
                value={r.name}
                onChange={(e) =>
                  updateReference(r.id, { name: e.target.value })
                }
              />
              <input
                placeholder="Firma"
                value={r.company}
                onChange={(e) =>
                  updateReference(r.id, { company: e.target.value })
                }
              />
              <input
                placeholder="İletişim"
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

        <Section title="Ehliyet">
          <label>
            <input
              type="checkbox"
              checked={drivingLicense.hasLicense}
              onChange={(e) =>
                setDrivingLicense({
                  ...drivingLicense,
                  hasLicense: e.target.checked,
                })
              }
            />{" "}
            Ehliyetim var
          </label>

          {drivingLicense.hasLicense && (
            <input
              placeholder="B, A2, C..."
              value={drivingLicense.types.join(", ")}
              onChange={(e) =>
                setDrivingLicense({
                  ...drivingLicense,
                  types: e.target.value
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
            />
          )}
        </Section>

        <Section title="Çalışma Tercihleri">
          <select
            value={preferences.workType || ""}
            onChange={(e) =>
              setPreferences({ workType: e.target.value as any })
            }
          >
            <option value="">Çalışma Türü</option>
            <option value="Remote">Remote</option>
            <option value="Hybrid">Hybrid</option>
            <option value="Onsite">Ofis</option>
          </select>

          <label>
            <input
              type="checkbox"
              checked={preferences.relocation || false}
              onChange={(e) =>
                setPreferences({ relocation: e.target.checked })
              }
            />{" "}
            Taşınabilirim
          </label>

          <input
            placeholder="Beklenen Maaş"
            value={preferences.expectedSalary || ""}
            onChange={(e) =>
              setPreferences({ expectedSalary: e.target.value })
            }
          />
        </Section>

        <Section title="Ek Bilgiler">
          <button className="add-btn" onClick={addExtra}>
            + Ek Bilgi
          </button>

          {extras.map((x) => (
            <div className="card" key={x.id}>
              <input
                placeholder="Başlık"
                value={x.title}
                onChange={(e) =>
                  updateExtra(x.id, { title: e.target.value })
                }
              />
              <input
                placeholder="Değer"
                value={x.value}
                onChange={(e) =>
                  updateExtra(x.id, { value: e.target.value })
                }
              />
              <button
                className="delete-btn"
                onClick={() => removeExtra(x.id)}
              >
                Sil
              </button>
            </div>
          ))}
        </Section>
      </div>

      <div className="footer-nav">
        <button onClick={() => navigate("/")}>← Önceki</button>
        <button className="next-btn" onClick={() => navigate("/template")}>
          Sonraki →
        </button>
      </div>
    </div>
  );
}