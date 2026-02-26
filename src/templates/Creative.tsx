import { useCVStore } from "store/cv.Store";

export default function Creative() {
  const { personal, experience, education, skills } = useCVStore();

  return (
    <div style={{ 
      display: "flex", 
      minHeight: "100vh", 
      fontFamily: "'Poppins', sans-serif", 
      background: "#fff",
      color: "#1a1a1a" 
    }}>
      
      {/* SOL SÜTUN - Sidebar */}
      <div style={{ 
        width: "35%", 
        background: "#f8fafc", // KREM RENK
        color: "#1a1a1a", // Yazı kontrastı için koyu renk
        padding: "50px 30px",
        display: "flex",
        flexDirection: "column",
        gap: "40px",
        borderRadius: "12px",
        boxShadow: "0 5px 20px rgba(0,0,0,0.05)"
      }}>
        {/* İSİM VE BAŞLIK */}
        <div>
          <h1 style={{ 
            fontSize: "32px", 
            fontWeight: "800", 
            lineHeight: "1.1",
            textTransform: "uppercase",
            marginBottom: "10px",
            color: "#38bdf8" // Canlı Turkuaz Vurgu
          }}>
            {personal.fullName}<br/>
            <span style={{ color: "#1a1a1a" }}>{personal.lastName}</span>
          </h1>
          <p style={{ fontSize: "14px", letterSpacing: "2px", opacity: "0.8" }}>
            {personal.title?.toUpperCase()}
          </p>
        </div>

        {/* İLETİŞİM BİLGİLERİ */}
        <section>
          <h3 style={{ borderBottom: "1px solid #e2e8f0", paddingBottom: "5px", marginBottom: "15px", fontSize: "16px" }}>İletişim</h3>
          <div style={{ fontSize: "13px", display: "flex", flexDirection: "column", gap: "8px", opacity: "0.9" }}>
            <div>{personal.email}</div>
            <div>{personal.phone}</div>
            <div>{personal.address}</div>
          </div>
        </section>

        {/* BECERİLER - Modern Tag Yapısı */}
        {skills.length > 0 && (
          <section>
            <h3 style={{ borderBottom: "1px solid #e2e8f0", paddingBottom: "5px", marginBottom: "15px", fontSize: "16px" }}>Beceriler</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {skills.map((s) => (
                <span key={s} style={{ 
                  padding: "5px 12px", 
                  background: "rgba(56, 189, 248, 0.1)", 
                  border: "1px solid #38bdf8",
                  borderRadius: "4px", 
                  fontSize: "11px",
                  color: "#38bdf8"
                }}>
                  {s}
                </span>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* SAĞ ALAN - İçerik */}
      <div style={{ width: "65%", padding: "50px 40px" }}>
        
        {/* ÖZET / PROFİL */}
        {personal.summary && (
          <section style={{ marginBottom: "45px" }}>
            <h2 style={{ fontSize: "20px", fontWeight: "700", marginBottom: "15px", color: "#1a1a1a" }}>Profil</h2>
            <p style={{ fontSize: "14px", lineHeight: "1.7", color: "#475569", fontStyle: "italic" }}>
              "{personal.summary}"
            </p>
          </section>
        )}

        {/* DENEYİM - Timeline Yapısı */}
        {experience.length > 0 && (
          <section style={{ marginBottom: "45px" }}>
            <h2 style={{ fontSize: "20px", fontWeight: "700", marginBottom: "20px", color: "#1a1a1a", borderLeft: "4px solid #38bdf8", paddingLeft: "15px" }}>
              İş Deneyimi
            </h2>
            {experience.map((e) => (
              <div key={e.id} style={{ marginBottom: "25px", position: "relative" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <strong style={{ fontSize: "16px" }}>{e.position}</strong>
                  <span style={{ fontSize: "12px", color: "#64748b", fontWeight: "600" }}>
                    {e.startDate} — {e.endDate || "GÜNCEL"}
                  </span>
                </div>
                <div style={{ color: "#38bdf8", fontSize: "14px", fontWeight: "500", marginBottom: "8px" }}>{e.company}</div>
                <p style={{ fontSize: "13px", color: "#64748b", lineHeight: "1.5" }}>{e.description}</p>
              </div>
            ))}
          </section>
        )}

        {/* EĞİTİM */}
        {education.length > 0 && (
          <section>
            <h2 style={{ fontSize: "20px", fontWeight: "700", marginBottom: "20px", color: "#1a1a1a", borderLeft: "4px solid #1a1a1a", paddingLeft: "15px" }}>
              Eğitim
            </h2>
            {education.map((e) => (
              <div key={e.id} style={{ marginBottom: "15px" }}>
                <div style={{ fontWeight: "600", fontSize: "15px" }}>{e.school}</div>
                <div style={{ fontSize: "13px", color: "#64748b" }}>{e.department}</div>
              </div>
            ))}
          </section>
        )}
      </div>
    </div>
  );
}