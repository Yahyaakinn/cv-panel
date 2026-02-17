import { useCVStore } from "../store/cvStore";

const MinimalTemplate = () => {
  const cv = useCVStore((s) => s.cv);
  const { personal } = cv;

  return (
    <div style={{ padding: 40, fontFamily: "Helvetica" }}>
      <h1>{personal.fullName}</h1>
      <p>{personal.title}</p>

      <p>{personal.email} · {personal.phone}</p>

      <hr />

      <p>{cv.experience.profile.data[0]?.summary}</p>
    </div>
  );
};

export default MinimalTemplate;