import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "./globals.css";
import "./mobile.css";

export const metadata: Metadata = {
  title: "Clubify · Sunway University",
  description: "Discover campus events, manage your club and review proposals.",
  icons: { icon: "/art/6dc2ae5385675ef2.svg" },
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
