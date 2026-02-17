import { TemplateType } from "../store/cv.Store";

export const templates: {
  id: TemplateType;
  name: string;
  preview: string;
  description: string;
  structure: string[];
  suitableFor: string[];
  notFor: string[];
}[] = [
  {
    id: "modern",
    name: "Modern Pro",
    preview: "/templates/modern.png",
    description:
      "Sol tarafta kişisel bilgiler, sağda detaylı iş deneyimi ve eğitim alanı bulunur.",
    structure: [
      "Fotoğraf alanı",
      "Sol sidebar",
      "İş deneyimi",
      "Eğitim & sertifikalar",
    ],
    suitableFor: [
      "Yeni mezun",
      "Kurumsal başvurular",
      "LinkedIn uyumlu CV",
    ],
    notFor: ["Aşırı yaratıcı CV isteyenler"],
  },

  {
    id: "creative",
    name: "Creative Split",
    preview: "/templates/creative.png",
    description:
      "Görsel ağırlıklı, yaratıcı pozisyonlar için tasarlanmış modern CV.",
    structure: [
      "Büyük başlık",
      "Serbest metin blokları",
      "Yaratıcı yerleşim",
    ],
    suitableFor: ["Tasarımcı", "Sosyal medya", "Yaratıcı işler"],
    notFor: ["Resmi devlet başvuruları"],
  },
];