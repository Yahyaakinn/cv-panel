export default function Watermark() {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
        fontSize: 48,
        fontWeight: "bold",
        color: "rgba(0,0,0,0.08)",
        transform: "rotate(-30deg)",
        zIndex: 5,
      }}
    >
      CV PANEL
    </div>
  );
}