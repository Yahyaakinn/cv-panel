type TemplateItem = {
  id: string;
  name: string;
  preview?: string;
  description?: string;
  structure?: string[];
  suitableFor?: string[];
};

type Props = {
  template: TemplateItem;
  selected: boolean;
  onSelect: () => void;
};

export default function TemplateCard({
  template,
  selected,
  onSelect,
}: Props) {
  const {
    name,
    preview,
    description,
    structure = [],
    suitableFor = [],
  } = template;

  return (
    <div
      onClick={onSelect}
      style={{
        border: selected ? "2px solid #06b6d4" : "1px solid #1f2937",
        borderRadius: 16,
        padding: 16,
        cursor: "pointer",
        background: "#111827",
        boxShadow: selected
          ? "0 12px 32px rgba(6,182,212,0.35)"
          : "0 4px 16px rgba(0,0,0,0.12)",
        transition: "all 0.3s ease",
      }}
    >
      {/* ===== PREVIEW ===== */}
      {preview ? (
        <img
          src={preview}
          alt={name}
          style={{
            width: "100%",
            height: 200,
            borderRadius: 12,
            marginBottom: 12,
            objectFit: "cover",
            background: "#1e293b",
            transition: "transform 0.3s, box-shadow 0.3s",
          }}
        />
      ) : (
        <div
          style={{
            height: 200,
            borderRadius: 12,
            marginBottom: 12,
            background: "#1e293b",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 14,
            color: "#94a3b8",
            fontWeight: 500,
          }}
        >
          Önizleme Yok
        </div>
      )}

      {/* ===== TITLE ===== */}
      <h3
        style={{
          marginBottom: 6,
          fontSize: 18,
          fontWeight: 600,
          background: selected
            ? "linear-gradient(90deg, #2563eb, #06b6d4)"
            : "none",
          WebkitBackgroundClip: selected ? "text" : "unset",
          WebkitTextFillColor: selected ? "transparent" : "#ffffff",
          color: selected ? undefined : "#ffffff",
          transition: "all 0.3s ease",
        }}
      >
        {name}
      </h3>

      {/* ===== DESCRIPTION ===== */}
      {description && (
        <p style={{ fontSize: 14, color: "#94a3b8", marginBottom: 10 }}>
          {description}
        </p>
      )}

      {/* ===== STRUCTURE ===== */}
      {structure.length > 0 && (
        <ul
          style={{
            fontSize: 13,
            marginTop: 6,
            paddingLeft: 16,
            color: "#cbd5e1",
          }}
        >
          {structure.map((s) => (
            <li key={s}>• {s}</li>
          ))}
        </ul>
      )}

      {/* ===== SUITABLE FOR ===== */}
      {suitableFor.length > 0 && (
        <div style={{ marginTop: 10, fontSize: 12, color: "#94a3b8" }}>
          <strong>Uygun:</strong>
          <div style={{ marginTop: 4 }}>
            {suitableFor.map((s) => (
              <div key={s}>✔ {s}</div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}