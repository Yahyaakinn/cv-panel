import { ReactNode } from "react";

export default function BaseLayout({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        maxWidth: 900,
        margin: "0 auto",
        padding: 40,
        fontFamily: "Inter, sans-serif",
      }}
    >
      {children}
    </div>
  );
}