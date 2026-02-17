import Input from "components/Input";
import { useCVStore } from "store/cv.Store";

export default function Skills() {
  const { skills, setSkills } = useCVStore();

  return (
    <Input
      label="Yetenekler (virgülle)"
      value={skills.join(",")}
      onChange={(e) =>
        setSkills(e.target.value.split(","))
      }
    />
  );
}