import { useCVStore } from "store/cv.Store";

import Modern from "./Modern";
import Minimal from "./Minimal";
import Dark from "./Dark";
import Elegant from "./Elegant";
import Creative from "./Creative";
import Corporate from "./Corporate";
import ModernPhotoTop from "./ModernPhotoTop";

export default function TemplateRenderer() {
  const template = useCVStore((s) => s.template);

  switch (template) {
    case "modern":
      return <Modern />;

    case "minimal":
      return <Minimal />;

    case "dark":
      return <Dark />;

    case "elegant":
      return <Elegant />;

    case "creative":
      return <Creative />;

    case "corporate":
      return <Corporate />;

    case "modernPhotoTop":
      return <ModernPhotoTop />;

    default:
      return <Modern />; // 🔒 beyaz ekran yok
  }
}