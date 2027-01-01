import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zenvorax Technologies | Web Apps, AI Automation & UI/UX",
  description:
    "Zenvorax delivers web applications, AI automation systems and UI/UX design for businesses and product teams.",
};
export const viewport: Viewport = { themeColor: "#2c1f33" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-aubergine font-sans text-ivory antialiased">{children}</body>
    </html>
  );
}