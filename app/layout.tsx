import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Eduvate Classroom Apps | AP Psychology Tools",
  description:
    "Teacher-built AP Psychology classroom apps for research methods, writing practice, data interpretation, science practices, and review.",
  openGraph: {
    title: "Eduvate Classroom Apps",
    description:
      "No-login classroom tools and TPT-ready product packs for AP Psychology teachers.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
