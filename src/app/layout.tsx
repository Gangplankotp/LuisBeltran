import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const mainFont = Space_Grotesk({
  variable: "--font-main",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Juan Beltrán — Diseñador UX",
  description:
    "Portafolio de Juan Beltrán, Diseñador UX especializado en páginas web y aplicaciones. Ubicado en Armenia, Colombia.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      className={`${mainFont.variable} h-full`}
      data-theme="cream"
    >
      <body className="h-full overflow-hidden antialiased">{children}</body>
    </html>
  );
}
