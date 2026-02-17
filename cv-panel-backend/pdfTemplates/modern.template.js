import { useCVStore } from "../store/cvStore";

const ModernTemplate = () => {
  const cv = useCVStore((s) => s.cv);
  const { personal } = cv;

  return (
    <div style={{ padding: 32, fontFamily: "Inter" }}>
      <header style={{ marginBottom: 24 }}>
        <h1>{personal.fullName}</h1>
        <h2 style={{ color: "#4f46e5" }}>{personal.title}</h2>
      </header>

      <section>
        <h3>Deneyim</h3>
        {cv.experience.work.data.map((job, i) => (
          <div key={i} style={{ marginBottom: 16 }}>
            <strong>{job.position}</strong> – {job.company}
            <div style={{ fontSize: 12, color: "#555" }}>
              {job.startDate} – {job.endDate}
            </div>
            <p>{job.description}</p>
          </div>
        ))}
      </section>
    </div>
  );
};

export default ModernTemplate;