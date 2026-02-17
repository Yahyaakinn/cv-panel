type Option = {
  label: string;
  value: string;
};

type SelectProps = {
  label?: string;
  value: string;
  options: Option[];
  onChange: (v: string) => void;
};

export default function Select({
  label,
  value,
  options,
  onChange,
}: SelectProps) {
  return (
    <div style={{ marginBottom: 12 }}>
      {label && <div style={{ marginBottom: 4 }}>{label}</div>}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: "100%",
          padding: 10,
          borderRadius: 6,
          background: "#111",
          color: "#fff",
          border: "1px solid #333",
        }}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}