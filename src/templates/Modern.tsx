import { useCVStore } from "../store/cv.Store";

export default function MinimalModern() {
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
    <div style={{
      display: "grid",
      gridTemplateColumns: "300px 1fr",
      minHeight: "1120px",
      background: "#f5f5f5",
      fontFamily: "'Inter', sans-serif",
      color: "#1a1a1a"
    }}>
      {/* ===== LEFT SIDEBAR ===== */}
      <aside style={{
        background: "#d1d5db", // Açık gri ton
        color: "#1f2937",
        padding: "60px 35px",
        display: "flex",
        flexDirection: "column",
        gap: "40px",
        borderRadius: "16px",
        boxShadow: "0 15px 35px rgba(0,0,0,0.08)"
      }}>
        {/* CONTACT */}
        <section>
          <h3 style={sidebarTitle}>İLETİŞİM</h3>
          <div style={sidebarContent}>
            <p style={contactLine}><span style={label}>E-POSTA</span><br />{personal.email || "—"}</p>
            <p style={contactLine}><span style={label}>TELEFON</span><br />{personal.phone || "—"}</p>
            <p style={contactLine}><span style={label}>ADRES</span><br />{personal.address || "—"}</p>
          </div>
        </section>

        {/* SKILLS */}
        {skills.length > 0 && (
          <section>
            <h3 style={sidebarTitle}>BECERİLER</h3>
            {skills.map((s) => (
              <div key={s} style={{ marginBottom: "15px" }}>
                <div style={{ fontSize: "12px", marginBottom: "5px", fontWeight: "500" }}>{s.toUpperCase()}</div>
                <div style={{ height: "4px", background: "#9ca3af", width: "100%", borderRadius: "4px", overflow: "hidden" }}>
                  <div style={{
                    height: "100%",
                    width: "80%",
                    background: "linear-gradient(90deg, #6366f1, #06b6d4)",
                    borderRadius: "4px"
                  }}></div>
                </div>
              </div>
            ))}
          </section>
        )}

        {/* LANGUAGES */}
        {languages.length > 0 && (
          <section>
            <h3 style={sidebarTitle}>DİLLER</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {languages.map((l) => (
                <span key={l} style={{
                  background: "#6366f1",
                  color: "#fff",
                  padding: "4px 10px",
                  borderRadius: "12px",
                  fontSize: "12px",
                  fontWeight: "600"
                }}>{l}</span>
              ))}
            </div>
          </section>
        )}
      </aside>

      {/* ===== MAIN CONTENT ===== */}
      <main style={{ padding: "80px 60px" }}>
        {/* HEADER */}
        <header style={{ marginBottom: "70px" }}>
          <h1 style={{ 
            fontSize: "56px", 
            fontWeight: "900", 
            margin: 0, 
            letterSpacing: "-2px",
            lineHeight: "0.9",
            textTransform: "uppercase",
            background: "linear-gradient(90deg, #6366f1, #06b6d4)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent"
          }}>
            {personal.fullName}<br />
            <span style={{ color: "#777" }}>{personal.lastName}</span>
          </h1>
          <div style={{ 
            marginTop: "20px", 
            fontSize: "18px", 
            fontWeight: "400", 
            letterSpacing: "3px",
            color: "#444" 
          }}>
            {personal.title?.toUpperCase()}
          </div>
        </header>

        {/* SUMMARY */}
        {personal.summary && (
          <section style={mainSection}>
            <h2 style={mainTitle}>PROFİL</h2>
            <p style={mainText}>{personal.summary}</p>
          </section>
        )}

        {/* EXPERIENCE */}
        {experience.length > 0 && (
          <section style={mainSection}>
            <h2 style={mainTitle}>DENEYİM</h2>
            {experience.map((e) => (
              <div key={e.id} style={experienceCard}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <h4 style={experienceCompany}>{e.company}</h4>
                  <span style={experienceDate}>{e.startDate} — {e.endDate || "GÜNCEL"}</span>
                </div>
                <div style={experiencePosition}>{e.position}</div>
                {e.description && <p style={experienceDesc}>{e.description}</p>}
              </div>
            ))}
          </section>
        )}

        {/* EDUCATION */}
        {education.length > 0 && (
          <section style={mainSection}>
            <h2 style={mainTitle}>EĞİTİM</h2>
            {education.map((e) => (
              <div key={e.id} style={educationCard}>
                <div style={educationSchool}>{e.school}</div>
                <div style={educationDept}>{e.department} — {e.endDate}</div>
              </div>
            ))}
          </section>
        )}

        {/* EXTRAS */}
        {extras.length > 0 && (
          <section>
            <h2 style={mainTitle}>DETAYLAR</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
              {extras.map((x) => (
                <div key={x.id} style={extrasCard}>
                  <div style={extrasTitle}>{x.title.toUpperCase()}</div>
                  <div style={extrasValue}>{x.value}</div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

/* ===== STYLES ===== */
const sidebarTitle = {
  fontSize: "13px",
  letterSpacing: "3px",
  fontWeight: "800",
  marginBottom: "20px",
  color: "#1f2937"
};
const sidebarContent = {
  fontSize: "13px",
  lineHeight: "1.6",
  color: "#374151"
};
const label = {
  fontSize: "10px",
  fontWeight: "900",
  color: "#4b5563",
  letterSpacing: "1px"
};
const contactLine = { margin: "0 0 15px 0" };
const mainSection = { marginBottom: "50px" };
const mainTitle = {
  fontSize: "14px",
  fontWeight: "900",
  letterSpacing: "4px",
  color: "#111",
  marginBottom: "20px",
  borderBottom: "2px solid #eee",
  paddingBottom: "6px"
};
const mainText = {
  fontSize: "15px",
  lineHeight: "1.8",
  color: "#444",
  maxWidth: "650px"
};
const experienceCard = {
  marginBottom: "25px",
  padding: "20px",
  background: "#f9fafb",
  borderRadius: "12px",
  transition: "all 0.2s",
  boxShadow: "0 5px 20px rgba(0,0,0,0.05)"
};
const experienceCompany = { margin: 0, fontSize: "18px", fontWeight: "700" };
const experienceDate = { fontSize: "12px", color: "#888", fontWeight: "600" };
const experiencePosition = { fontSize: "14px", color: "#666", marginTop: "4px", fontWeight: "500" };
const experienceDesc = { fontSize: "14px", color: "#777", marginTop: "10px", lineHeight: "1.6" };
const educationCard = { marginBottom: "20px", padding: "16px", background: "#fff", borderRadius: "10px", boxShadow: "0 3px 12px rgba(0,0,0,0.03)" };
const educationSchool = { fontWeight: "700", fontSize: "15px" };
const educationDept = { fontSize: "13px", color: "#888" };
const extrasCard = { borderTop: "1px solid #eee", paddingTop: "10px", paddingBottom: "10px", borderRadius: "8px", background: "#f7f7f7" };
const extrasTitle = { fontSize: "11px", color: "#999", fontWeight: "700" };
const extrasValue = { fontSize: "13px", color: "#444" };