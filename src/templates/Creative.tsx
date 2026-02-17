import { useCVStore } from "store/cv.Store";

export default function Creative() {
  const { personal, experience, education, skills } = useCVStore();

  return (
    <div style={{ padding: 40, background: "#f8fafc" }}>
      {/* HEADER */}
      <header style={{ marginBottom: 32 }}>
        <h1>
          {personal.fullName} {personal.lastName}
        </h1>
        <p style={{ fontSize: 16, color: "#555" }}>
          {personal.title}
        </p>
      </header>

      {/* PROFILE */}
      {personal.summary && (
        <section style={{ marginBottom: 28 }}>
          <h2>Profil</h2>
          <p style={{ lineHeight: 1.6 }}>{personal.summary}</p>
        </section>
      )}

      {/* EXPERIENCE */}
      {experience.length > 0 && (
        <section style={{ marginBottom: 28 }}>
          <h2>Deneyim</h2>
          {experience.map((e) => (
            <div key={e.id} style={{ marginBottom: 14 }}>
              <strong>{e.position}</strong> – {e.company}
              <div style={{ fontSize: 14, color: "#666" }}>
                {e.startDate} – {e.endDate || "Devam ediyor"}
              </div>
            </div>
          ))}
        </section>
      )}

      {/* EDUCATION */}
      {education.length > 0 && (
        <section style={{ marginBottom: 28 }}>
          <h2>Eğitim</h2>
          {education.map((e) => (
            <div key={e.id} style={{ marginBottom: 12 }}>
              <strong>{e.school}</strong> – {e.department}
            </div>
          ))}
        </section>
      )}

      {/* SKILLS */}
      {skills.length > 0 && (
        <section>
          <h2>Beceriler</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {skills.map((s) => (
              <span
                key={s}
                style={{
                  padding: "4px 10px",
                  background: "#e5e7eb",
                  borderRadius: 12,
                  fontSize: 13,
                }}
              >
                {s}
              </span>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}