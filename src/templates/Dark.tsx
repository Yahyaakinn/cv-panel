import { useCVStore } from "../store/cv.Store";

export default function NeoProfessional() {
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
    <div style={{
      maxWidth: 950,
      margin: "40px auto",
      background: "#ffffff",
      color: "#1e293b",
      fontFamily: "'Segoe UI', Roboto, sans-serif",
      display: "flex",
      boxShadow: "0 20px 50px rgba(0,0,0,0.1)",
      borderRadius: "24px",
      overflow: "hidden",
      border: "1px solid #f1f5f9"
    }}>
      
      {/* SOL DAR ŞERİT (VURGU ALANI) */}
      <div style={{
        width: "80px",
        background: "linear-gradient(180deg, #6366f1 0%, #a855f7 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
        gap: "100px"
      }}>
        <div style={{ transform: "rotate(-90deg)", whiteSpace: "nowrap", fontWeight: "900", fontSize: "12px", letterSpacing: "5px", opacity: 0.7 }}>
          CURRICULUM VITAE
        </div>
        <div style={{ fontWeight: "900", fontSize: "24px" }}>•</div>
        <div style={{ transform: "rotate(-90deg)", whiteSpace: "nowrap", fontWeight: "900", fontSize: "12px", letterSpacing: "5px", opacity: 0.7 }}>
          {new Date().getFullYear()}
        </div>
      </div>

      {/* ANA İÇERİK */}
      <div style={{ flex: 1, padding: "50px" }}>
        
        {/* ÜST BİLGİ VE ÖZET KARTI */}
        <header style={{ marginBottom: "50px", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div style={{ maxWidth: "60%" }}>
            <h1 style={{ margin: 0, fontSize: "42px", fontWeight: "800", color: "#0f172a", lineHeight: "1" }}>
              {personal.fullName} <span style={{ color: "#6366f1" }}>{personal.lastName}</span>
            </h1>
            <h3 style={{ margin: "10px 0 20px 0", fontSize: "18px", color: "#64748b", fontWeight: "500" }}>
              {personal.title}
            </h3>
            <p style={{ fontSize: "14px", lineHeight: "1.6", color: "#475569" }}>
              {personal.summary}
            </p>
          </div>
          
          <div style={{ 
            background: "#f8fafc", 
            padding: "20px", 
            borderRadius: "16px", 
            fontSize: "13px", 
            border: "1px solid #f1f5f9",
            color: "#64748b" 
          }}>
            <div style={{ marginBottom: "8px" }}>📍 {personal.address}</div>
            <div style={{ marginBottom: "8px" }}>📞 {personal.phone}</div>
            <div>✉️ {personal.email}</div>
          </div>
        </header>

        {/* DENEYİM VE EĞİTİM (SOL GENİŞ) */}
        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: "40px" }}>
          
          <div>
            {experience.length > 0 && (
              <section style={{ marginBottom: "40px" }}>
                <h2 style={sectionTitle}>Deneyim</h2>
                {experience.map((e) => (
                  <div key={e.id} style={experienceCard}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
                      <strong style={{ fontSize: "16px", color: "#1e293b" }}>{e.position}</strong>
                      <span style={dateBadge}>{e.startDate} - {e.endDate || "Güncel"}</span>
                    </div>
                    <div style={{ color: "#6366f1", fontWeight: "600", fontSize: "14px", marginBottom: "10px" }}>{e.company}</div>
                    <p style={{ fontSize: "13px", color: "#64748b", margin: 0 }}>{e.description}</p>
                  </div>
                ))}
              </section>
            )}

            {education.length > 0 && (
              <section>
                <h2 style={sectionTitle}>Eğitim</h2>
                {education.map((e) => (
                  <div key={e.id} style={{ marginBottom: "15px", paddingLeft: "15px", borderLeft: "2px solid #e2e8f0" }}>
                    <div style={{ fontWeight: "700", fontSize: "14px" }}>{e.school}</div>
                    <div style={{ fontSize: "13px", color: "#64748b" }}>{e.department}</div>
                    <div style={{ fontSize: "12px", color: "#94a3b8" }}>{e.startDate} - {e.endDate}</div>
                  </div>
                ))}
              </section>
            )}
          </div>

          {/* SAĞ TARAF (BECERİ VE DİĞERLERİ) */}
          <aside>
            <section style={cardSection}>
              <h2 style={sectionTitle}>Beceriler</h2>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {skills.map((s) => (
                  <span key={s} style={skillTag}>{s}</span>
                ))}
              </div>
            </section>

            {languages.length > 0 && (
              <section style={cardSection}>
                <h2 style={sectionTitle}>Diller</h2>
                {languages.map((l) => (
                  <div key={l} style={{ fontSize: "14px", marginBottom: "5px", display: "flex", alignItems: "center" }}>
                    <span style={{ width: "8px", height: "8px", background: "#a855f7", borderRadius: "50%", marginRight: "10px" }}></span>
                    {l}
                  </div>
                ))}
              </section>
            )}

            {certificates.length > 0 && (
              <section style={cardSection}>
                <h2 style={sectionTitle}>Sertifikalar</h2>
                {certificates.map((c) => (
                  <div key={c.id} style={{ fontSize: "12px", color: "#475569", marginBottom: "8px", padding: "8px", background: "#fdfbff", borderRadius: "8px" }}>
                    🏆 {c.title}
                  </div>
                ))}
              </section>
            )}

            {/* EKSTRA BİLGİLER (KÜÇÜK KUTULAR) */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              {drivingLicense?.hasLicense && (
                <div style={smallInfoBox}>
                  <div style={{ fontSize: "10px", fontWeight: "bold", opacity: 0.5 }}>EHLİYET</div>
                  <div style={{ fontSize: "12px" }}>{drivingLicense.types[0]}</div>
                </div>
              )}
              {preferences.workType && (
                <div style={smallInfoBox}>
                  <div style={{ fontSize: "10px", fontWeight: "bold", opacity: 0.5 }}>ÇALIŞMA</div>
                  <div style={{ fontSize: "12px" }}>{preferences.workType}</div>
                </div>
              )}
            </div>
          </aside>

        </div>
      </div>
    </div>
  );
}

/* YENİ NESİL STİLLER */

const sectionTitle = {
  fontSize: "14px",
  textTransform: "uppercase" as const,
  letterSpacing: "2px",
  color: "#94a3b8",
  marginBottom: "20px",
  fontWeight: "800"
};

const experienceCard = {
  background: "#ffffff",
  padding: "20px",
  borderRadius: "16px",
  border: "1px solid #f1f5f9",
  marginBottom: "20px",
  boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.02)"
};

const dateBadge = {
  fontSize: "11px",
  background: "#eff6ff",
  color: "#2563eb",
  padding: "4px 10px",
  borderRadius: "20px",
  fontWeight: "700"
};

const cardSection = {
  background: "#f8fafc",
  padding: "25px",
  borderRadius: "20px",
  marginBottom: "25px",
  border: "1px solid #f1f5f9"
};

const skillTag = {
  fontSize: "12px",
  background: "#ffffff",
  padding: "6px 12px",
  borderRadius: "10px",
  border: "1px solid #e2e8f0",
  color: "#475569",
  fontWeight: "500"
};

const smallInfoBox = {
  background: "#1e293b",
  color: "white",
  padding: "12px",
  borderRadius: "12px",
  textAlign: "center" as const
};