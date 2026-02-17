import { useCVStore } from "../store/cv.Store";

export default function DarkProfessional() {
  const {
    personal,
    experience,
    education,
    certificates,
    skills,
    languages,
    projects,
    drivingLicense,
    preferences,
    references,
    extras,
  } = useCVStore();

  return (
    <div
      style={{
        maxWidth: 900,
        margin: "0 auto",
        background: "#0f172a",
        color: "#e5e7eb",
        fontFamily: "Inter, system-ui, sans-serif",
        borderRadius: 8,
        overflow: "hidden",
      }}
    >
      {/* HEADER */}
      <header
        style={{
          padding: "32px 40px",
          background: "#020617",
          borderBottom: "1px solid #1e293b",
        }}
      >
        <h1 style={{ margin: 0, fontSize: 32 }}>
          {personal.fullName} {personal.lastName}
        </h1>

        <p style={{ marginTop: 6, fontSize: 18, color: "#38bdf8" }}>
          {personal.title}
        </p>

        <p style={{ marginTop: 12, color: "#94a3b8", fontSize: 14 }}>
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && <span> • {personal.phone}</span>}
          {personal.address && <span> • {personal.address}</span>}
        </p>
      </header>

      {/* BODY */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.8fr 1fr",
          gap: 40,
          padding: "32px 40px",
        }}
      >
        {/* LEFT */}
        <div>
          {personal.summary && (
            <section style={section}>
              <h2 style={title}>Profil</h2>
              <p>{personal.summary}</p>
            </section>
          )}

          {experience.length > 0 && (
            <section style={section}>
              <h2 style={title}>İş Deneyimi</h2>
              {experience.map((e) => (
                <div key={e.id} style={{ marginBottom: 24 }}>
                  <strong>{e.position}</strong>
                  <div>{e.company}</div>
                  <div style={muted}>
                    {e.startDate} – {e.endDate || "Devam ediyor"}
                  </div>
                  {e.description && <p>{e.description}</p>}
                </div>
              ))}
            </section>
          )}

          {education.length > 0 && (
            <section style={section}>
              <h2 style={title}>Eğitim</h2>
              {education.map((e) => (
                <div key={e.id} style={{ marginBottom: 16 }}>
                  <strong>{e.school}</strong> – {e.department}
                  <div style={muted}>
                    {e.startDate} – {e.endDate}
                  </div>
                </div>
              ))}
            </section>
          )}

          {projects.length > 0 && (
            <section style={section}>
              <h2 style={title}>Projeler</h2>
              {projects.map((p) => (
                <div key={p.id} style={{ marginBottom: 16 }}>
                  <strong>{p.name}</strong>
                  <p>{p.description}</p>
                  {p.link && (
                    <a href={p.link} target="_blank">
                      {p.link}
                    </a>
                  )}
                </div>
              ))}
            </section>
          )}
        </div>

        {/* RIGHT */}
        <aside>
          {skills.length > 0 && (
            <section style={section}>
              <h2 style={title}>Beceriler</h2>
              {skills.map((s) => (
                <div key={s}>{s}</div>
              ))}
            </section>
          )}

          {languages.length > 0 && (
            <section style={section}>
              <h2 style={title}>Diller</h2>
              <ul>
                {languages.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </section>
          )}

          {certificates.length > 0 && (
            <section style={section}>
              <h2 style={title}>Sertifikalar</h2>
              <ul>
                {certificates.map((c) => (
                  <li key={c.id}>{c.title}</li>
                ))}
              </ul>
            </section>
          )}

          {drivingLicense?.hasLicense && (
            <section style={section}>
              <h2 style={title}>Ehliyet</h2>
              <p>{drivingLicense.types.join(", ")}</p>
            </section>
          )}

          {(preferences.workType || preferences.expectedSalary) && (
            <section style={section}>
              <h2 style={title}>Tercihler</h2>
              {preferences.workType && <div>{preferences.workType}</div>}
              {preferences.expectedSalary && (
                <div>{preferences.expectedSalary}</div>
              )}
            </section>
          )}

          {references.length > 0 && (
            <section style={section}>
              <h2 style={title}>Referanslar</h2>
              {references.map((r) => (
                <div key={r.id}>{r.name}</div>
              ))}
            </section>
          )}

          {extras.length > 0 && (
            <section style={section}>
              <h2 style={title}>Ek Bilgiler</h2>
              {extras.map((x) => (
                <div key={x.id}>
                  <strong>{x.title}:</strong> {x.value}
                </div>
              ))}
            </section>
          )}
        </aside>
      </div>
    </div>
  );
}

/* STYLES */

const section = { marginBottom: 32 };

const title = {
  fontSize: 17,
  marginBottom: 14,
  borderBottom: "1px solid #1e293b",
  paddingBottom: 6,
};

const muted = {
  color: "#94a3b8",
  fontSize: 13,
};