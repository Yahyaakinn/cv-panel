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
    description: "Sol tarafta kişisel bilgiler, sağda detaylı iş deneyimi ve eğitim alanı bulunur.",
    structure: [
      "Kişisel Bilgiler (Ad-Soyad, E-posta, Adres, Telefon, Ehliyet)",
      "Profil Fotoğrafı (Opsiyonel: Varsa gösterilir)",
      "Hakkımda (Profil Özeti)",
      "İş Deneyimi (Tüm detaylar ve tarihler)",
      "Eğitim (Okul, Bölüm, Tüm detaylar ve tarihler)",
      "Beceriler (Teknik ve Sosyal)",
      "Diller",
      "Sertifikalar",
      "Projeler & Portföy",
      "Referanslar",
      "Çalışma Tercihleri & Ek Bilgiler"
    ],
    suitableFor: ["Yeni mezun", "Kurumsal başvurular", "LinkedIn uyumlu CV"],
    notFor: ["Aşırı yaratıcı CV isteyenler"],
  },
  {
    id: "creative",
    name: "Creative Split",
    preview: "/templates/creative.png",
    description: "Görsel ağırlıklı, yaratıcı pozisyonlar için tasarlanmış modern CV.",
    structure: [
      "Profil Fotoğrafı (Opsiyonel: Varsa gösterilir)",
      "Büyük Başlık (İsim Soyisim)",
      "Hakkımda Blokları",
      "İş Deneyimi (Tarih ve Detay odaklı)",
      "Eğitim (Detaylı liste)",
      "Beceriler & Diller (Görsel ağırlıklı)",
      "Projeler & Portföy Linkleri",
      "Sertifikalar & Ehliyet",
      "Referanslar",
      "Çalışma Tercihleri & Ek Bilgiler"
    ],
    suitableFor: ["Tasarımcı", "Sosyal medya", "Yaratıcı işler"],
    notFor: ["Resmi devlet başvuruları"],
  },
  // Buraya ileride ekleyeceğin tüm şablonlar aynı full yapıyı destekleyecek
];