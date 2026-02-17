import { useCVStore } from "../store/cv.Store";

export default function Minimal() {
  const {
    personal,
    experience,
    education,
    certificates,
    skills,
    languages,
    extras,
  } = useCVStore();

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "240px 1fr",
        minHeight: "1120px",
        fontFamily: "Arial, Helvetica, sans-serif",
      }}
    >
      {/* ===== LEFT ===== */}
      <aside
        style={{
          background: "#3f5f86",
          color: "#ffffff",
          padding: 28,
        }}
      >
        <h3 style={{ marginBottom: 12 }}>Kişisel</h3>

        <p style={{ marginBottom: 10 }}>
          <strong>İsim</strong><br />
          {personal.fullName} {personal.lastName}
        </p>

        <p style={{ marginBottom: 10 }}>
          <strong>Telefon</strong><br />
          {personal.phone || "-"}
        </p>

        <p style={{ marginBottom: 10 }}>
          <strong>E-posta</strong><br />
          {personal.email || "-"}
        </p>

        {skills.length > 0 && (
          <div>
            <h3 style={{ marginTop: 24, marginBottom: 12 }}>Beceriler</h3>
            {skills.map((s) => (
              <div
                key={s}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 6,
                  fontSize: 13,
                }}
              >
                <span>{s}</span>
                <span>★★★★☆</span>
              </div>
            ))}
          </div>
        )}

        {languages.length > 0 && (
          <div>
            <h3 style={{ marginTop: 24, marginBottom: 12 }}>Diller</h3>
            {languages.map((l) => (
              <div key={l}>• {l}</div>
            ))}
          </div>
        )}
      </aside>

      {/* ===== RIGHT ===== */}
      <main style={{ padding: 40 }}>
        <header style={{ marginBottom: 28 }}>
          <h1>
            {personal.fullName} {personal.lastName}
          </h1>
          <p style={{ color: "#444" }}>{personal.title}</p>
        </header>

        {personal.summary && (
          <section style={{ marginBottom: 24 }}>
            <h2>Profil</h2>
            <p>{personal.summary}</p>
          </section>
        )}

        {experience.length > 0 && (
          <section style={{ marginBottom: 24 }}>
            <h2>İş Deneyimi</h2>
            {experience.map((e) => (
              <div key={e.id} style={{ marginBottom: 12 }}>
                <strong>
                  {e.position} – {e.company}
                </strong>
                <div style={{ fontSize: 14, color: "#666" }}>
                  {e.startDate} – {e.endDate || "Devam ediyor"}
                </div>
              </div>
            ))}
          </section>
        )}

        {education.length > 0 && (
          <section style={{ marginBottom: 24 }}>
            <h2>Eğitim</h2>
            {education.map((e) => (
              <div key={e.id} style={{ marginBottom: 12 }}>
                <strong>{e.school}</strong> – {e.department}
                <div style={{ fontSize: 14, color: "#666" }}>
                  {e.startDate} – {e.endDate}
                </div>
              </div>
            ))}
          </section>
        )}

        {certificates.length > 0 && (
          <section style={{ marginBottom: 24 }}>
            <h2>Sertifikalar</h2>
            {certificates.map((c) => (
              <div key={c.id}>{c.title}</div>
            ))}
          </section>
        )}

        {extras.length > 0 && (
          <section>
            <h2>Ek Bilgiler</h2>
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