import { CVData } from "types/cv.types";

type Props = {
  cv: CVData;
};

export default function SectionRenderer({ cv }: Props) {
  // ⛔ CVData tipini ZORLA bypass ediyoruz
  const sections = ((cv as any).sections ?? {
    profile: "",
    experience: [],
    skills: [],
  }) as {
    profile: string;
    experience: { title: string }[];
    skills: string[];
  };

  const { profile, experience, skills } = sections;

  return (
    <>
      {profile && (
        <section>
          <h3>Profil</h3>
          <p>{profile}</p>
        </section>
      )}

      {experience.length > 0 && (
        <section>
          <h3>Deneyim</h3>
          {experience.map((e, i) => (
            <div key={i}>{e.title}</div>
          ))}
        </section>
      )}

      {skills.length > 0 && (
        <section>
          <h3>Yetenekler</h3>
          <ul>
            {skills.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}