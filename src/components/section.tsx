import { useState } from "react";

interface SectionProps {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export default function Section({
  title,
  icon,
  children,
  defaultOpen = true,
}: SectionProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="section">
      {/* HEADER */}
      <div
        className="section-header"
        onClick={() => setOpen(!open)}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          cursor: "pointer",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          {icon && <span className="section-icon">{icon}</span>}
          <h3 style={{ margin: 0 }}>{title}</h3>
        </div>

        <span style={{ fontSize: 14, opacity: 0.7 }}>
          {open ? "▲" : "▼"}
        </span>
      </div>

      {/* BODY */}
      {open && <div className="section-body">{children}</div>}
    </div>
  );
}