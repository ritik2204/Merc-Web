import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Legend - 3D Merchandise Customizer",
  description: "AI-Powered 3D Customization • Perfect Fit Guarantee | Design Your Legend with our premium merchandise customization platform",
  keywords: ["merchandise", "customization", "3D", "design", "AI", "jersey", "hoodie"],
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
