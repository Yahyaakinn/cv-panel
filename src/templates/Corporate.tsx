import { useCVStore } from "store/cv.Store";

export default function Corporate() {
  const {
    personal,
    experience,
    education,
    skills,
    languages,
    certificates,
  } = useCVStore();

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 40 }}>
      {/* HEADER */}
      <header style={{ marginBottom: 32 }}>
        <h1>
          {personal.fullName} {personal.lastName}
        </h1>

        <p style={{ fontSize: 18, color: "#444" }}>
          {personal.title}
        </p>

        <p style={{ color: "#666", fontSize: 14 }}>
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && <span> • {personal.phone}</span>}
          {personal.address && <span> • {personal.address}</span>}
        </p>
      </header>

      {/* SUMMARY */}
      {personal.summary && (
        <section style={{ marginBottom: 28 }}>
          <h2>Özet</h2>
          <p>{personal.summary}</p>
        </section>
      )}

      {/* EXPERIENCE */}
      {experience.length > 0 && (
        <section style={{ marginBottom: 28 }}>
          <h2>İş Deneyimi</h2>
          {experience.map((e) => (
            <div key={e.id} style={{ marginBottom: 16 }}>
              <strong>
                {e.position} – {e.company}
              </strong>
              <div style={{ fontSize: 14, color: "#666" }}>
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
          <h2>Eğitim</h2>
          {education.map((e) => (
            <div key={e.id} style={{ marginBottom: 14 }}>
              <strong>
                {e.school} – {e.department}
              </strong>
              <div style={{ fontSize: 14, color: "#666" }}>
                {e.startDate} – {e.endDate}
              </div>
            </div>
          ))}
        </section>
      )}

      {/* SKILLS */}
      {skills.length > 0 && (
        <section style={{ marginBottom: 28 }}>
          <h2>Yetkinlikler</h2>
          <ul>
            {skills.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </section>
      )}

      {/* LANGUAGES */}
      {languages.length > 0 && (
        <section style={{ marginBottom: 28 }}>
          <h2>Diller</h2>
          <ul>
            {languages.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </section>
      )}

      {/* CERTIFICATES */}
      {certificates.length > 0 && (
        <section>
          <h2>Sertifikalar</h2>
          <ul>
            {certificates.map((c) => (
              <li key={c.id}>{c.title}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}