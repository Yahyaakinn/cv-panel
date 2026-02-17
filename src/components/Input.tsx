import type { ChangeEvent } from "react";

type InputChangeEvent =
  ChangeEvent<HTMLInputElement | HTMLTextAreaElement>;

interface InputProps {
  label: string;
  value?: string; // 🔥 string | undefined kabul eder
  onChange: (e: InputChangeEvent) => void;
  textarea?: boolean;
}

export default function Input({
  label,
  value = "", // 🔒 her zaman string’e düşer
  onChange,
  textarea = false,
}: InputProps) {
  return (
    <div style={{ marginBottom: 16 }}>
      <label style={{ display: "block", marginBottom: 6 }}>
        {label}
      </label>

      {textarea ? (
        <textarea
          value={value}
          onChange={onChange}
          rows={4}
          style={{ width: "100%" }}
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={onChange}
          style={{ width: "100%" }}
        />
      )}
    </div>
  );
}