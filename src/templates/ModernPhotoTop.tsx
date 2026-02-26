import { useCVStore } from "store/cv.Store";

export default function ModernPhotoTopA4() {
  const { personal, experience, education, skills, languages } = useCVStore();

  return (
    <div style={{
      width: "210mm",        // A4 genişliği
      minHeight: "297mm",    // A4 yüksekliği
      margin: "10mm auto",
      padding: "20mm 25mm",
      background: "#ffffff",
      color: "#1a1a1a",
      fontFamily: "'Inter', system-ui, sans-serif",
      boxSizing: "border-box",
      pageBreakInside: "avoid"
    }}>
      {/* HEADER */}
      <header style={{ textAlign: "center", marginBottom: "25mm" }}>
        {personal.photo && (
          <div style={{
            width: 120,
            height: 120,
            borderRadius: "40px",
            overflow: "hidden",
            margin: "0 auto 15px",
            border: "4px solid #f8fafc"
          }}>
            <img src={personal.photo} alt="Profil" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        )}

        <h1 style={{
          fontSize: "32px",
          fontWeight: "800",
          margin: 0,
          letterSpacing: "-1px",
          color: "#0f172a"
        }}>
          {personal.fullName} <span style={{ color: "#6366f1" }}>{personal.lastName}</span>
        </h1>

        <p style={{
          fontSize: "14px",
          fontWeight: "500",
          color: "#64748b",
          marginTop: "5px",
          textTransform: "uppercase",
          letterSpacing: "1.5px"
        }}>
          {personal.title}
        </p>

        <div style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "10px",
          marginTop: "10px",
          fontSize: "12px",
          color: "#94a3b8"
        }}>
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && <span>• {personal.phone}</span>}
          {personal.address && <span>• {personal.address}</span>}
        </div>

        {personal.summary && (
          <div style={{
            marginTop: "15px",
            padding: "10px 15px",
            background: "#f8fafc",
            borderRadius: "12px",
            lineHeight: "1.6",
            color: "#475569",
            fontSize: "13px",
            fontStyle: "italic"
          }}>
            "{personal.summary}"
          </div>
        )}
      </header>

      <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "15mm" }}>
        
        {/* EXPERIENCE */}
        {experience.length > 0 && (
          <section>
            <h2 style={sectionTitle}>İş Deneyimi</h2>
            {experience.map((e) => (
              <div key={e.id} style={{ marginBottom: "15mm" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <h3 style={{ fontSize: "16px", margin: 0, color: "#1e293b" }}>{e.position}</h3>
                  <span style={{
                    fontSize: "11px",
                    fontWeight: "600",
                    color: "#6366f1",
                    background: "#eef2ff",
                    padding: "2px 8px",
                    borderRadius: "10px"
                  }}>
                    {e.startDate} – {e.endDate || "Devam ediyor"}
                  </span>
                </div>
                <div style={{ color: "#475569", fontWeight: "600", fontSize: "14px", marginTop: "2px" }}>{e.company}</div>
                {e.description && <p style={{ fontSize: "13px", color: "#64748b", marginTop: "5px", lineHeight: "1.5" }}>{e.description}</p>}
              </div>
            ))}
          </section>
        )}

        {/* EDUCATION */}
        {education.length > 0 && (
          <section>
            <h2 style={sectionTitle}>Eğitim</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10mm" }}>
              {education.map((e) => (
                <div key={e.id} style={{
                  padding: "10px",
                  border: "1px solid #f1f5f9",
                  borderRadius: "10px",
                  pageBreakInside: "avoid"
                }}>
                  <div style={{ fontWeight: "700", color: "#1e293b" }}>{e.school}</div>
                  <div style={{ fontSize: "13px", color: "#6366f1", marginTop: "1px" }}>{e.department}</div>
                  <div style={{ fontSize: "12px", color: "#94a3b8", marginTop: "5px" }}>{e.startDate} – {e.endDate}</div>
                  {e.diplomaGrade && <div style={{ fontSize: "11px", marginTop: "3px", color: "#475569" }}><strong>Not:</strong> {e.diplomaGrade}</div>}
                </div>
              ))}
            </div>
          </section>
        )}

      </div>
    </div>
  );
}

const sectionTitle = {
  fontSize: "13px",
  textTransform: "uppercase" as const,
  letterSpacing: "2px",
  color: "#94a3b8",
  borderBottom: "1.5px solid #f1f5f9",
  paddingBottom: "6px",
  marginBottom: "8px",
  fontWeight: "700"
};