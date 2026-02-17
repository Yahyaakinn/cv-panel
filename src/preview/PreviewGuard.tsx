import { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export default function PreviewGuard({ children }: Props) {
  // ❌ premium kontrolü YOK
  // ❌ overlay YOK
  // ❌ yazı YOK

  return <>{children}</>;
}