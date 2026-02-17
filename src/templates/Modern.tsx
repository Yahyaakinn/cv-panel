import { useCVStore } from "../store/cv.Store";

export default function ModernTemplate() {
  const {
    personal,
    experience,
    education,
    certificates,
    references,
    skills,
    languages,
    projects,
    portfolio,
    drivingLicense,
    preferences,
    extras,
  } = useCVStore();

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "280px 1fr",
        minHeight: "1120px",
        background: "#ffffff",
        fontFamily: "Arial, Helvetica, sans-serif",
        color: "#222",
      }}
    >
      {/* ===== SOL PANEL ===== */}
      <aside
        style={{
          background: "#2f6f63",
          color: "#ffffff",
          padding: 24,
        }}
      >
        {/* FOTO */}
        <div
          style={{
            width: 140,
            height: 140,
            borderRadius: "50%",
            background: "#ffffff55",
            margin: "0 auto 24px",
            overflow: "hidden",
          }}
        >
          {personal.photo && (
            <img
              src={personal.photo}
              alt="Profil"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          )}
        </div>

        <h3 style={{ marginBottom: 12 }}>Kişisel Bilgiler</h3>

        <p>{personal.fullName} {personal.lastName}</p>
        <p>{personal.phone || "-"}</p>
        <p>{personal.email || "-"}</p>
        <p>{personal.address || "-"}</p>

        {skills.length > 0 && (
          <div style={{ marginTop: 24 }}>
            <h3>Beceriler</h3>
            {skills.map((s) => (
              <div key={s}>• {s}</div>
            ))}
          </div>
        )}

        {languages.length > 0 && (
          <div style={{ marginTop: 24 }}>
            <h3>Diller</h3>
            {languages.map((l) => (
              <div key={l}>• {l}</div>
            ))}
          </div>
        )}
      </aside>

      {/* ===== SAĞ TARAF ===== */}
      <main style={{ padding: 32 }}>
        <header style={{ marginBottom: 32 }}>
          <h1>
            {personal.fullName} {personal.lastName}
          </h1>
          <h3 style={{ color: "#555" }}>{personal.title}</h3>
        </header>

        {personal.summary && (
          <section style={{ marginBottom: 32 }}>
            <h2>Hakkımda</h2>
            <p>{personal.summary}</p>
          </section>
        )}

        {experience.length > 0 && (
          <section style={{ marginBottom: 32 }}>
            <h2>İş Deneyimi</h2>
            {experience.map((e) => (
              <div key={e.id} style={{ marginBottom: 16 }}>
                <strong>{e.position} – {e.company}</strong>
                <div style={{ fontSize: 14, color: "#666" }}>
                  {e.startDate} – {e.endDate || "Devam ediyor"}
                </div>
                {e.description && <p>{e.description}</p>}
              </div>
            ))}
          </section>
        )}

        {education.length > 0 && (
          <section style={{ marginBottom: 32 }}>
            <h2>Eğitim</h2>
            {education.map((e) => (
              <div key={e.id} style={{ marginBottom: 16 }}>
                <strong>{e.school}</strong> – {e.department}
                <div style={{ fontSize: 14, color: "#666" }}>
                  {e.startDate} – {e.endDate}
                </div>
              </div>
            ))}
          </section>
        )}

        {projects.length > 0 && (
          <section style={{ marginBottom: 32 }}>
            <h2>Projeler</h2>
            {projects.map((p) => (
              <div key={p.id} style={{ marginBottom: 12 }}>
                <strong>{p.name}</strong>
                <p>{p.description}</p>
                {p.link && (
                  <a href={p.link} target="_blank">
                    Proje Linki
                  </a>
                )}
              </div>
            ))}
          </section>
        )}

        {portfolio.length > 0 && (
          <section style={{ marginBottom: 32 }}>
            <h2>Portföy</h2>
            <ul>
              {portfolio.map((p) => (
                <li key={p.id}>
                  <a href={p.url} target="_blank">
                    {p.title}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {certificates.length > 0 && (
          <section style={{ marginBottom: 32 }}>
            <h2>Sertifikalar</h2>
            {certificates.map((c) => (
              <div key={c.id}>{c.title}</div>
            ))}
          </section>
        )}

        {drivingLicense?.hasLicense && (
          <section style={{ marginBottom: 32 }}>
            <h2>Ehliyet</h2>
            <p>{drivingLicense.types.join(", ")}</p>
          </section>
        )}

        {(preferences.workType || preferences.expectedSalary) && (
          <section style={{ marginBottom: 32 }}>
            <h2>Tercihler</h2>
            {preferences.workType && <div>{preferences.workType}</div>}
            {preferences.expectedSalary && <div>{preferences.expectedSalary}</div>}
          </section>
        )}

        {references.length > 0 && (
          <section style={{ marginBottom: 32 }}>
            <h2>Referanslar</h2>
            {references.map((r) => (
              <div key={r.id}>{r.name}</div>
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