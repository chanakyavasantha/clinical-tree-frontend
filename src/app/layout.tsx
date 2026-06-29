import type { Metadata } from "next";
import type { ReactNode } from "react";
import "reactflow/dist/style.css";
import "../styles.css";

export const metadata: Metadata = {
  title: "ClinAudit Studio",
  description: "Interactive clinical reasoning tree for diagnosis support",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
