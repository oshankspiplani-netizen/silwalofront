import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Silwalo - Custom Tailored Clothing",
  description: "Premium custom tailoring for Men, Women & Children. Get perfectly fitted clothes with AI-powered size estimation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
