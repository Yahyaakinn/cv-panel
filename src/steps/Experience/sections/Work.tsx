import Input from "components/Input";
import { useCVStore } from "store/cv.Store";

export default function Work() {
  const { workType, setWorkType } = useCVStore();

  return (
    <Input
      label="Çalışma Şekli"
      value={workType}
      onChange={(e) => setWorkType(e.target.value)}
    />
  );
}