import type { Metadata } from "next";
import { Bebas_Neue, DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: ["400"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "Cal Alpha Sigma Phi | UC Berkeley's Premier Fraternity",
  description: "Alpha Sigma Phi at UC Berkeley - Excellence in Brotherhood, Leadership & Service since 1913. Join the top fraternity at Cal.",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  keywords: ["UC Berkeley fraternity", "Cal Greek life", "Alpha Sigma Phi", "Berkeley brotherhood", "rush Alpha Sig"],
  openGraph: {
    title: "Cal Alpha Sigma Phi | UC Berkeley's Premier Fraternity",
    description: "Join California's premier brotherhood. Alpha Sigma Phi at UC Berkeley.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${bebasNeue.variable} ${dmSans.variable} ${playfairDisplay.variable} antialiased`}
        style={{
          fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
        }}
      >
        {children}
      </body>
    </html>
  );
}
