import Input from "components/Input";
import { useCVStore } from "store/cv.Store";

export default function Languages() {
  const { languages, setLanguages } = useCVStore();

  return (
    <Input
      label="Diller (virgülle)"
      value={languages.join(",")}
      onChange={(e) =>
        setLanguages(e.target.value.split(","))
      }
    />
  );
}