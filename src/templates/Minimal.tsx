import { useCVStore } from "store/cv.Store";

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
    <div style={{
      display: "grid",
      gridTemplateColumns: "300px 1fr",
      minHeight: "1120px",
      background: "#ffffff",
      fontFamily: "'Inter', sans-serif",
      color: "#1a1a1a"
    }}>
      {/* ===== LEFT SIDEBAR (BLUE & CHIC) ===== */}
      <aside style={{
        background: "#1e4fa1", // Artık mavi ton
        color: "#ffffff",
        padding: "60px 35px",
        display: "flex",
        flexDirection: "column",
        gap: "40px"
      }}>
        {/* CONTACT SECTION */}
        <section>
          <h3 style={sidebarTitle}>İLETİŞİM</h3>
          <div style={sidebarContent}>
            <p style={{ margin: "0 0 15px 0" }}>
              <span style={label}>E-POSTA</span><br />
              {personal.email || "—"}
            </p>
            <p style={{ margin: "0 0 15px 0" }}>
              <span style={label}>TELEFON</span><br />
              {personal.phone || "—"}
            </p>
            <p style={{ margin: 0 }}>
              <span style={label}>ADRES</span><br />
              {personal.address || "—"}
            </p>
          </div>
        </section>

        {/* SKILLS WITH MODERN BARS */}
        {skills.length > 0 && (
          <section>
            <h3 style={sidebarTitle}>BECERİLER</h3>
            {skills.map((s) => (
              <div key={s} style={{ marginBottom: "15px" }}>
                <div style={{ fontSize: "12px", marginBottom: "5px", fontWeight: "500" }}>{s.toUpperCase()}</div>
                <div style={{ height: "3px", background: "#1452a3", width: "100%", borderRadius: "2px" }}>
                  <div style={{ height: "100%", background: "#ffffff", width: "80%", borderRadius: "2px" }}></div>
                </div>
              </div>
            ))}
          </section>
        )}

        {/* LANGUAGES */}
        {languages.length > 0 && (
          <section>
            <h3 style={sidebarTitle}>DİLLER</h3>
            {languages.map((l) => (
              <div key={l} style={{ fontSize: "13px", marginBottom: "8px", display: "flex", alignItems: "center", gap: "10px" }}>
                <div style={{ width: "6px", height: "6px", border: "1px solid #fff", borderRadius: "50%" }}></div>
                {l}
              </div>
            ))}
          </section>
        )}
      </aside>

      {/* ===== MAIN CONTENT (CLEAN & TYPOGRAPHIC) ===== */}
      <main style={{ padding: "80px 60px" }}>
        <header style={{ marginBottom: "70px" }}>
          <h1 style={{ 
            fontSize: "56px", 
            fontWeight: "900", 
            margin: 0, 
            letterSpacing: "-2px",
            lineHeight: "0.9",
            textTransform: "uppercase"
          }}>
            {personal.fullName}<br />
            <span style={{ color: "#777" }}>{personal.lastName}</span>
          </h1>
          <div style={{ 
            marginTop: "20px", 
            fontSize: "18px", 
            fontWeight: "300", 
            letterSpacing: "4px",
            color: "#888" 
          }}>
            {personal.title?.toUpperCase()}
          </div>
        </header>

        {/* SUMMARY */}
        {personal.summary && (
          <section style={mainSection}>
            <h2 style={mainTitle}>PROFİL</h2>
            <p style={{ fontSize: "15px", lineHeight: "1.8", color: "#444", maxWidth: "600px" }}>
              {personal.summary}
            </p>
          </section>
        )}

        {/* EXPERIENCE */}
        {experience.length > 0 && (
          <section style={mainSection}>
            <h2 style={mainTitle}>DENEYİM</h2>
            {experience.map((e) => (
              <div key={e.id} style={{ marginBottom: "35px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <h4 style={{ margin: 0, fontSize: "18px", fontWeight: "700" }}>{e.company}</h4>
                  <span style={{ fontSize: "12px", color: "#bbb", fontWeight: "600" }}>{e.startDate} — {e.endDate || "GÜNCEL"}</span>
                </div>
                <div style={{ fontSize: "14px", color: "#666", marginTop: "4px", fontWeight: "500" }}>{e.position}</div>
                {e.description && <p style={{ fontSize: "14px", color: "#777", marginTop: "10px", lineHeight: "1.6" }}>{e.description}</p>}
              </div>
            ))}
          </section>
        )}

        {/* EDUCATION */}
        {education.length > 0 && (
          <section style={mainSection}>
            <h2 style={mainTitle}>EĞİTİM</h2>
            {education.map((e) => (
              <div key={e.id} style={{ marginBottom: "20px" }}>
                <div style={{ fontWeight: "700", fontSize: "15px" }}>{e.school}</div>
                <div style={{ fontSize: "13px", color: "#888" }}>{e.department} — {e.endDate}</div>
              </div>
            ))}
          </section>
        )}

        {/* EXTRAS (MINIMALIST GRID) */}
        {extras.length > 0 && (
          <section>
            <h2 style={mainTitle}>DETAYLAR</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
              {extras.map((x) => (
                <div key={x.id} style={{ borderTop: "1px solid #eee", paddingTop: "10px" }}>
                  <div style={{ fontSize: "11px", color: "#bbb", fontWeight: "700" }}>{x.title.toUpperCase()}</div>
                  <div style={{ fontSize: "13px", color: "#444" }}>{x.value}</div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

/* STYLES */
const sidebarTitle = {
  fontSize: "13px",
  letterSpacing: "3px",
  fontWeight: "800",
  marginBottom: "20px",
  color: "#eef"
};

const sidebarContent = {
  fontSize: "13px",
  lineHeight: "1.6",
  color: "#dde"
};

const label = {
  fontSize: "10px",
  fontWeight: "900",
  color: "#cde",
  letterSpacing: "1px"
};

const mainSection = {
  marginBottom: "50px"
};

const mainTitle = {
  fontSize: "12px",
  fontWeight: "900",
  letterSpacing: "5px",
  color: "#333",
  marginBottom: "25px",
  borderBottom: "1px solid #ccc",
  paddingBottom: "10px"
};