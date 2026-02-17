import React from "react";

type ButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  variant?: "primary" | "secondary";
};

export default function Button({
  children,
  onClick,
  type = "button",
  disabled = false,
  variant = "secondary",
}: ButtonProps) {
  const background =
    variant === "primary" ? "#4f46e5" : "#0ea5e9";

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{
        padding: "12px 20px",
        background,
        color: "#fff",
        border: "none",
        borderRadius: 8,
        fontSize: 15,
        fontWeight: 500,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.6 : 1,
        transition: "all .2s ease",
      }}
    >
      {children}
    </button>
  );
}