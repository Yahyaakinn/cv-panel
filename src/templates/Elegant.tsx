import { useCVStore } from "../store/cv.Store";

export default function ElegantModern() {
  const {
    personal,
    experience,
    education,
    certificates,
    skills,
    languages,
    drivingLicense,
    preferences,
    references,
    extras,
  } = useCVStore();

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "280px 1fr",
        gap: 24,
        minHeight: "100vh",
        fontFamily: "Inter, system-ui, sans-serif",
        color: "#1f2937",
        background: "#f9fafb",
        padding: 40,
      }}
    >
      {/* LEFT PANEL */}
      <aside
        style={{
          background: "#ffffff",
          borderRadius: 24,
          padding: 32,
          boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {personal.photo && (
          <img
            src={personal.photo}
            alt="Profil"
            style={{
              width: 140,
              height: 140,
              borderRadius: "50%",
              objectFit: "cover",
              border: "4px solid #6366f1",
              marginBottom: 16,
            }}
          />
        )}
        <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 4, textAlign: "center" }}>
          {personal.fullName} {personal.lastName}
        </h2>
        <p style={{ fontSize: 16, color: "#6366f1", marginBottom: 16, textAlign: "center" }}>
          {personal.title || "-"}
        </p>

        {/* CONTACT */}
        <div style={{ width: "100%", marginBottom: 24 }}>
          <h4 style={{ fontWeight: 600, marginBottom: 8 }}>İletişim</h4>
          <p style={{ fontSize: 14, color: "#6b7280" }}>{personal.email || "-"}</p>
          <p style={{ fontSize: 14, color: "#6b7280" }}>{personal.phone || "-"}</p>
          <p style={{ fontSize: 14, color: "#6b7280" }}>{personal.address || "-"}</p>
        </div>

        {/* SKILLS */}
        {skills.length > 0 && (
          <div style={{ width: "100%", marginBottom: 24 }}>
            <h4 style={{ fontWeight: 600, marginBottom: 8 }}>Beceriler</h4>
            {skills.map((s) => (
              <div
                key={s}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 6,
                }}
              >
                <span>{s}</span>
                <div
                  style={{
                    width: 80,
                    height: 6,
                    borderRadius: 3,
                    background: "#e5e7eb",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: "80%",
                      height: "100%",
                      background: "#6366f1",
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* LANGUAGES */}
        {languages.length > 0 && (
          <div style={{ width: "100%" }}>
            <h4 style={{ fontWeight: 600, marginBottom: 8 }}>Diller</h4>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {languages.map((l) => (
                <span
                  key={l}
                  style={{
                    background: "#6366f1",
                    color: "#fff",
                    padding: "4px 10px",
                    borderRadius: 12,
                    fontSize: 12,
                  }}
                >
                  {l}
                </span>
              ))}
            </div>
          </div>
        )}
      </aside>

      {/* RIGHT PANEL */}
      <main
        style={{
          background: "#ffffff",
          borderRadius: 24,
          padding: 32,
          boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* SUMMARY */}
        {personal.summary && (
          <section style={{ marginBottom: 28 }}>
            <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 12 }}>
              Hakkında
            </h2>
            <p style={{ background: "#f3f4f6", padding: 16, borderRadius: 12 }}>
              {personal.summary}
            </p>
          </section>
        )}

        {/* EXPERIENCE */}
        {experience.length > 0 && (
          <section style={{ marginBottom: 28 }}>
            <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 12 }}>
              İş Deneyimi
            </h2>
            {experience.map((e) => (
              <div
                key={e.id}
                style={{
                  marginBottom: 16,
                  padding: 16,
                  borderLeft: "4px solid #6366f1",
                  background: "#f9fafb",
                  borderRadius: 12,
                }}
              >
                <strong style={{ fontSize: 16 }}>{e.position}</strong> – {e.company}
                <div style={{ fontSize: 14, color: "#6b7280" }}>
                  {e.startDate} – {e.endDate || "Devam ediyor"}
                </div>
                {e.description && <p>{e.description}</p>}
              </div>
            ))}
          </section>
        )}

        {/* EDUCATION */}
        {education.length > 0 && (
          <section style={{ marginBottom: 28 }}>
            <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 12 }}>
              Eğitim
            </h2>
            {education.map((e) => (
              <div
                key={e.id}
                style={{
                  marginBottom: 14,
                  padding: 16,
                  background: "#f3f4f6",
                  borderRadius: 12,
                }}
              >
                <strong>{e.school}</strong> – {e.department}
                <div style={{ fontSize: 14, color: "#6b7280" }}>
                  {e.startDate} – {e.endDate}
                </div>
              </div>
            ))}
          </section>
        )}

        {/* CERTIFICATES */}
        {certificates.length > 0 && (
          <section style={{ marginBottom: 28 }}>
            <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 12 }}>
              Sertifikalar
            </h2>
            {certificates.map((c) => (
              <div
                key={c.id}
                style={{
                  padding: 8,
                  background: "#f3f4f6",
                  borderRadius: 8,
                  marginBottom: 6,
                }}
              >
                {c.title}
              </div>
            ))}
          </section>
        )}

        {/* DRIVING LICENSE */}
        {drivingLicense?.hasLicense && (
          <section style={{ marginBottom: 28 }}>
            <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 12 }}>
              Ehliyet
            </h2>
            <p>{drivingLicense.types.join(", ")}</p>
          </section>
        )}

        {/* PREFERENCES */}
        {(preferences.workType || preferences.expectedSalary) && (
          <section style={{ marginBottom: 28 }}>
            <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 12 }}>
              Tercihler
            </h2>
            {preferences.workType && <div>{preferences.workType}</div>}
            {preferences.expectedSalary && <div>{preferences.expectedSalary}</div>}
          </section>
        )}

        {/* REFERENCES */}
        {references.length > 0 && (
          <section style={{ marginBottom: 28 }}>
            <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 12 }}>
              Referanslar
            </h2>
            {references.map((r) => (
              <div key={r.id}>{r.name}</div>
            ))}
          </section>
        )}

        {/* EXTRAS */}
        {extras.length > 0 && (
          <section>
            <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 12 }}>
              Ek Bilgiler
            </h2>
            {extras.map((x) => (
              <div key={x.id}>
                <strong>{x.title}:</strong> {x.value}
              </div>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}