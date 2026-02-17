interface Props {
  title: string;
  date: string;
  description?: string;
  dotColor?: string;
}

export default function TimelineRow({
  title,
  date,
  description,
  dotColor = "#2563eb",
}: Props) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "20px 1fr",
        gap: 16,
        marginBottom: 24,
      }}
    >
      {/* TIMELINE */}
      <div style={{ position: "relative" }}>
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            background: dotColor,
            display: "block",
            marginTop: 6,
          }}
        />
        <span
          style={{
            position: "absolute",
            top: 18,
            left: 4,
            width: 2,
            height: "100%",
            background: "#e5e7eb",
          }}
        />
      </div>

      {/* CONTENT */}
      <div>
        <strong>{title}</strong>
        <div style={{ fontSize: 13, color: "#6b7280" }}>
          {date}
        </div>
        {description && (
          <p style={{ marginTop: 6 }}>{description}</p>
        )}
      </div>
    </div>
  );
}