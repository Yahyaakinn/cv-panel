import { useCVStore } from "store/cv.Store";

export default function CorporateModern() {
  const {
    personal,
    experience,
    education,
    skills,
    languages,
    certificates,
  } = useCVStore();

  return (
    <div
      style={{
        maxWidth: 900,
        margin: "0 auto",
        padding: "40px 20px",
        fontFamily: "Inter, system-ui, sans-serif",
        color: "#1f2937",
        lineHeight: 1.5,
      }}
    >
      {/* ===== HEADER ===== */}
      <header
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: 40,
          gap: 20,
        }}
      >
        {personal.photo && (
          <img
            src={personal.photo}
            alt="Profil"
            style={{
              width: 120,
              height: 120,
              borderRadius: "50%",
              objectFit: "cover",
              border: "3px solid #2563eb",
            }}
          />
        )}
        <div>
          <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 4 }}>
            {personal.fullName} {personal.lastName}
          </h1>
          <p style={{ fontSize: 18, color: "#6366f1", marginBottom: 6 }}>
            {personal.title}
          </p>
          <p style={{ fontSize: 14, color: "#6b7280" }}>
            {personal.email && <span>{personal.email}</span>}
            {personal.phone && <span> • {personal.phone}</span>}
            {personal.address && <span> • {personal.address}</span>}
          </p>
        </div>
      </header>

      {/* ===== SUMMARY ===== */}
      {personal.summary && (
        <section style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 12 }}>
            📌 Özet
          </h2>
          <p style={{ background: "#f3f4f6", padding: 16, borderRadius: 12 }}>
            {personal.summary}
          </p>
        </section>
      )}

      {/* ===== EXPERIENCE ===== */}
      {experience.length > 0 && (
        <section style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 16 }}>
            💼 İş Deneyimi
          </h2>
          {experience.map((e) => (
            <div
              key={e.id}
              style={{
                marginBottom: 16,
                padding: 16,
                borderLeft: "4px solid #2563eb",
                background: "#f9fafb",
                borderRadius: 8,
              }}
            >
              <strong style={{ fontSize: 16 }}>{e.position}</strong> –{" "}
              {e.company}
              <div style={{ fontSize: 14, color: "#6b7280", marginBottom: 6 }}>
                {e.startDate} – {e.endDate || "Devam ediyor"}
              </div>
              {e.description && <p>{e.description}</p>}
            </div>
          ))}
        </section>
      )}

      {/* ===== EDUCATION ===== */}
      {education.length > 0 && (
        <section style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 16 }}>
            🎓 Eğitim
          </h2>
          {education.map((e) => (
            <div
              key={e.id}
              style={{
                marginBottom: 14,
                padding: 16,
                background: "#f3f4f6",
                borderRadius: 8,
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

      {/* ===== SKILLS ===== */}
      {skills.length > 0 && (
        <section style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 12 }}>
            🛠️ Yetkinlikler
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {skills.map((s) => (
              <span
                key={s}
                style={{
                  background: "#2563eb",
                  color: "#fff",
                  padding: "6px 12px",
                  borderRadius: 12,
                  fontSize: 14,
                }}
              >
                {s}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* ===== LANGUAGES ===== */}
      {languages.length > 0 && (
        <section style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 12 }}>
            🌐 Diller
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {languages.map((l) => (
              <span
                key={l}
                style={{
                  background: "#6b7280",
                  color: "#fff",
                  padding: "6px 12px",
                  borderRadius: 12,
                  fontSize: 14,
                }}
              >
                {l}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* ===== CERTIFICATES ===== */}
      {certificates.length > 0 && (
        <section style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 12 }}>
            📜 Sertifikalar
          </h2>
          <ul>
            {certificates.map((c) => (
              <li
                key={c.id}
                style={{
                  padding: 8,
                  background: "#f3f4f6",
                  borderRadius: 8,
                  marginBottom: 6,
                }}
              >
                {c.title}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}