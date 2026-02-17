import { useCVStore } from "../store/cv.Store";

export default function Elegant() {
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
        gridTemplateColumns: "260px 1fr",
        minHeight: "1120px",
        fontFamily: "Arial, Helvetica, sans-serif",
      }}
    >
      {/* LEFT */}
      <aside
        style={{
          background: "#1e4fa1",
          color: "#fff",
          padding: 32,
        }}
      >
        <h3 style={{ marginBottom: 12 }}>İletişim</h3>

        <p>{personal.address || "-"}</p>
        <p>{personal.phone || "-"}</p>
        <p>{personal.email || "-"}</p>

        {skills.length > 0 && (
          <>
            <h3 style={{ marginTop: 24, marginBottom: 12 }}>Beceriler</h3>
            {skills.map((s) => (
              <div
                key={s}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 6,
                }}
              >
                <span>{s}</span>
                <span>★★★★☆</span>
              </div>
            ))}
          </>
        )}

        {languages.length > 0 && (
          <>
            <h3 style={{ marginTop: 24, marginBottom: 12 }}>Diller</h3>
            {languages.map((l) => (
              <div key={l}>• {l}</div>
            ))}
          </>
        )}
      </aside>

      {/* RIGHT */}
      <main style={{ padding: 40 }}>
        <header style={{ marginBottom: 32 }}>
          <h1>
            {personal.fullName} {personal.lastName}
          </h1>
          <p style={{ fontSize: 18, color: "#444" }}>
            {personal.title}
          </p>
        </header>

        {personal.summary && (
          <section style={{ marginBottom: 28 }}>
            <h2>Hakkında</h2>
            <p>{personal.summary}</p>
          </section>
        )}

        {experience.length > 0 && (
          <section style={{ marginBottom: 28 }}>
            <h2>İş Deneyimi</h2>
            {experience.map((e) => (
              <div key={e.id} style={{ marginBottom: 14 }}>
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

        {education.length > 0 && (
          <section style={{ marginBottom: 28 }}>
            <h2>Eğitim</h2>
            {education.map((e) => (
              <div key={e.id} style={{ marginBottom: 14 }}>
                <strong>{e.school}</strong> – {e.department}
                <div style={{ fontSize: 14, color: "#666" }}>
                  {e.startDate} – {e.endDate}
                </div>
              </div>
            ))}
          </section>
        )}

        {certificates.length > 0 && (
          <section style={{ marginBottom: 28 }}>
            <h2>Sertifikalar</h2>
            {certificates.map((c) => (
              <div key={c.id}>{c.title}</div>
            ))}
          </section>
        )}

        {drivingLicense?.hasLicense && (
          <section style={{ marginBottom: 28 }}>
            <h2>Ehliyet</h2>
            <p>{drivingLicense.types.join(", ")}</p>
          </section>
        )}

        {(preferences.workType || preferences.expectedSalary) && (
          <section style={{ marginBottom: 28 }}>
            <h2>Tercihler</h2>
            {preferences.workType && <div>{preferences.workType}</div>}
            {preferences.expectedSalary && (
              <div>{preferences.expectedSalary}</div>
            )}
          </section>
        )}

        {references.length > 0 && (
          <section style={{ marginBottom: 28 }}>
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