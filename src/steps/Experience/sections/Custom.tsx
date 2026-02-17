import Input from "components/Input";
import { useCVStore } from "store/cv.Store";

export default function Custom() {
  const { about, setAbout } = useCVStore();

  return (
    <Input
      label="Hakkında"
      textarea
      value={about}
      onChange={(e) => setAbout(e.target.value)}
    />
  );
}