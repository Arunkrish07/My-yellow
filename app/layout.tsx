import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cinematicFont = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-cinematic",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const sansFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Journey To You | A Cinematic Proposal",
  description: "An interactive, scroll-driven cinematic storytelling experience and proposal. From Chennai, India to Winnipeg, Canada.",
  keywords: ["cinematic proposal", "storytelling website", "love story", "Chennai to Winnipeg", "interactive memoir"],
  authors: [{ name: "Antigravity" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${cinematicFont.variable} ${sansFont.variable} font-sans antialiased text-foreground bg-background`}
      >
        {children}
      </body>
    </html>
  );
}
