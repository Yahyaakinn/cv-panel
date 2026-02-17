import { useCVStore } from "../store/cvStore";

const DarkTemplate = () => {
  const cv = useCVStore((s) => s.cv);
  const { personal } = cv;

  return (
    <div
      style={{
        backgroundColor: "#0f172a",
        color: "#e5e7eb",
        minHeight: "100vh",
        padding: 32,
        fontFamily: "Inter",
      }}
    >
      <h1>{personal.fullName}</h1>
      <h3 style={{ color: "#38bdf8" }}>{personal.title}</h3>

      <hr style={{ borderColor: "#334155", margin: "16px 0" }} />

      <h4>Deneyimler</h4>
      {cv.experience.work.data.map((job, i) => (
        <div key={i} style={{ marginBottom: 12 }}>
          <strong>{job.position}</strong> – {job.company}
        </div>
      ))}
    </div>
  );
};

export default DarkTemplate;