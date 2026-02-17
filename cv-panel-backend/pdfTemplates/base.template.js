import { useCVStore } from "../store/cvStore";

const BaseTemplate = () => {
  const cv = useCVStore((s) => s.cv);
  const { personal } = cv;

  return (
    <div style={{ padding: 32, fontFamily: "Arial" }}>
      <h1>{personal.fullName}</h1>
      <h3>{personal.title}</h3>

      <p>{personal.email}</p>
      <p>{personal.phone}</p>

      <hr />

      {cv.experience.work.data.map((job, i) => (
        <div key={i} style={{ marginBottom: 12 }}>
          <strong>{job.position}</strong> – {job.company}
          <div>{job.startDate} / {job.endDate}</div>
          <p>{job.description}</p>
        </div>
      ))}
    </div>
  );
};

export default BaseTemplate;