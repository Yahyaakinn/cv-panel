import Input from "components/Input";
import { useCVStore } from "store/cv.Store";

export default function Certificates() {
  const {
    certificates,
    addCertificate,
    updateCertificate,
    removeCertificate,
  } = useCVStore();

  return (
    <div>
      <h3>Sertifikalar</h3>

      {certificates.map((cert) => (
        <div key={cert.id} style={{ marginBottom: 16 }}>
          <Input
            label="Sertifika Adı"
            value={cert.title}
            onChange={(e) =>
              updateCertificate(cert.id, {
                title: e.target.value,
              })
            }
          />

          <Input
            label="Kurum"
            value={cert.organization || ""}
            onChange={(e) =>
              updateCertificate(cert.id, {
                organization: e.target.value,
              })
            }
          />

          <Input
            label="Yıl"
            value={cert.year || ""}
            onChange={(e) =>
              updateCertificate(cert.id, {
                year: e.target.value,
              })
            }
          />

          <button
            onClick={() => removeCertificate(cert.id)}
            style={{ marginTop: 8 }}
          >
            Sil
          </button>
        </div>
      ))}

      <button onClick={addCertificate}>+ Sertifika Ekle</button>
    </div>
  );
}