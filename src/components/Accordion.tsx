import { useState } from "react";

type Props = {
  title: string;
  children: React.ReactNode;
};

export default function Accordion({ title, children }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ border: "1px solid #333", borderRadius: 6, marginBottom: 10 }}>
      <div
        onClick={() => setOpen(!open)}
        style={{
          padding: 10,
          cursor: "pointer",
          background: "#1a1a1a",
        }}
      >
        {title}
      </div>

      {open && <div style={{ padding: 10 }}>{children}</div>}
    </div>
  );
}