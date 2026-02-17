type TemplateItem = {
  id: string;
  name: string;
  preview?: string;
  description: string;
  structure: string[];
  suitableFor: string[];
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
  return (
    <div
      onClick={onSelect}
      style={{
        border: selected ? "2px solid #6366f1" : "1px solid #e5e7eb",
        borderRadius: 12,
        padding: 16,
        cursor: "pointer",
        background: "#fff",
        boxShadow: selected
          ? "0 10px 30px rgba(99,102,241,0.25)"
          : "0 6px 16px rgba(0,0,0,0.08)",
        transition: "0.2s",
      }}
    >
      {/* PREVIEW */}
      {template.preview && (
        <img
          src={template.preview}
          alt={template.name}
          style={{
            width: "100%",
            borderRadius: 8,
            marginBottom: 12,
            objectFit: "cover",
          }}
        />
      )}

      {/* TITLE */}
      <h3 style={{ marginBottom: 6 }}>{template.name}</h3>

      <p style={{ fontSize: 14, color: "#475569" }}>
        {template.description}
      </p>

      {/* STRUCTURE */}
      {template.structure.length > 0 && (
        <ul style={{ fontSize: 13, marginTop: 10 }}>
          {template.structure.map((s) => (
            <li key={s}>• {s}</li>
          ))}
        </ul>
      )}

      {/* SUITABLE */}
      {template.suitableFor.length > 0 && (
        <div style={{ marginTop: 10, fontSize: 12 }}>
          <strong>Uygun:</strong>
          {template.suitableFor.map((s) => (
            <div key={s}>✔ {s}</div>
          ))}
        </div>
      )}
    </div>
  );
}