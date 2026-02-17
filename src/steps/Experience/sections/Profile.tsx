import Input from "components/Input";
import { useCVStore } from "store/cv.Store";
import type { ChangeEvent } from "react";

export default function Profile() {
  const { personal, setPersonal } = useCVStore();

  const onChange =
    (field: keyof typeof personal) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setPersonal({ [field]: e.target.value });
    };

  return (
    <div style={{ maxWidth: 600 }}>
      <h2>Kişisel Bilgiler</h2>

      {/* ================= FOTOĞRAF EKLEME ================= */}
      <label style={{ display: "block", marginBottom: 12 }}>
        Profil Fotoğrafı
        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onloadend = () => {
              setPersonal({ photo: reader.result as string });
            };
            reader.readAsDataURL(file);
          }}
        />
      </label>

      {personal.photo && (
        <img
          src={personal.photo}
          alt="Profil Fotoğrafı"
          style={{
            width: 120,
            height: 120,
            objectFit: "cover",
            borderRadius: "50%",
            marginBottom: 20,
            border: "2px solid #ddd",
          }}
        />
      )}
      {/* ==================================================== */}

      <Input
        label="Ad Soyad"
        value={personal.fullName}
        onChange={onChange("fullName")}
      />

      <Input
        label="Meslek"
        value={personal.title}
        onChange={onChange("title")}
      />

      <Input
        label="E-posta"
        value={personal.email}
        onChange={onChange("email")}
      />

      <Input
        label="Telefon"
        value={personal.phone}
        onChange={onChange("phone")}
      />

      <Input
        label="Hakkında"
        textarea
        value={personal.summary}
        onChange={onChange("summary")}
      />
    </div>
  );
}