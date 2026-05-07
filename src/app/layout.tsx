import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Precily — Clinical Copilot",
  description:
    "AI-driven clinical copilot for oncology — patient context, recommendations, and reasoning.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
