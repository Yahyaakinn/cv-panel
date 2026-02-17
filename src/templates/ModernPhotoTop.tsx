import { useCVStore } from "store/cv.Store";

export default function ModernPhotoTop() {
  const { personal, experience, education } = useCVStore();

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 40 }}>
      {/* ===== PHOTO + HEADER ===== */}
      <header
        style={{
          textAlign: "center",
          marginBottom: 40,
        }}
      >
        {/* FOTO */}
        {personal.photo && (
          <div
            style={{
              width: 140,
              height: 140,
              borderRadius: "50%",
              overflow: "hidden",
              margin: "0 auto 20px",
            }}
          >
            <img
              src={personal.photo}
              alt="Profil"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </div>
        )}

        <h1>
          {personal.fullName} {personal.lastName}
        </h1>
        <p style={{ fontSize: 18, color: "#555" }}>
          {personal.title}
        </p>

        {personal.summary && (
          <p
            style={{
              marginTop: 16,
              maxWidth: 600,
              marginInline: "auto",
              lineHeight: 1.6,
              color: "#444",
            }}
          >
            {personal.summary}
          </p>
        )}
      </header>

      {/* ===== EXPERIENCE ===== */}
      {experience.length > 0 && (
        <section style={{ marginBottom: 32 }}>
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

      {/* ===== EDUCATION ===== */}
      {education.length > 0 && (
        <section>
          <h2>Eğitim</h2>
          {education.map((e) => (
            <div key={e.id} style={{ marginBottom: 14 }}>
              <strong>
                {e.school} – {e.department}
              </strong>
              <div style={{ fontSize: 14, color: "#666" }}>
                {e.startDate} – {e.endDate}
              </div>
              {e.diplomaGrade && (
                <div>Diploma Notu: {e.diplomaGrade}</div>
              )}
            </div>
          ))}
        </section>
      )}
    </div>
  );
}