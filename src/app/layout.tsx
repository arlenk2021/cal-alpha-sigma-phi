import type { Metadata } from "next";
import { Libre_Baskerville, Archivo, Oswald } from "next/font/google";
import "./globals.css";

const libreBaskerville = Libre_Baskerville({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const archivo = Archivo({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const oswald = Oswald({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://calalphasig.org"),
  title: {
    default: "Cal Alpha Sigma Phi | Eta Chapter at UC Berkeley Since 1913",
    template: "%s | Cal Alpha Sigma Phi",
  },
  description:
    "The Eta Chapter of Alpha Sigma Phi at UC Berkeley. Founded in 1913, we are one of the oldest fraternities on campus with 110+ active members committed to scholarship, brotherhood, and service.",
  keywords: [
    "UC Berkeley fraternity",
    "Cal Greek life",
    "Alpha Sigma Phi Berkeley",
    "Eta Chapter",
    "Berkeley fraternities",
    "rush Alpha Sig",
    "Cal brotherhood",
    "Greek life UC Berkeley",
    "fraternity rush spring 2026",
  ],
  authors: [{ name: "Cal Alpha Sigma Phi" }],
  creator: "Alpha Sigma Phi - Eta Chapter",
  publisher: "Alpha Sigma Phi - Eta Chapter",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Cal Alpha Sigma Phi | Eta Chapter Since 1913",
    description:
      "The Eta Chapter of Alpha Sigma Phi at UC Berkeley. Over a century of brotherhood, scholarship, and service on the Berkeley campus.",
    url: "https://calalphasig.org",
    siteName: "Cal Alpha Sigma Phi",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Cal Alpha Sigma Phi - Eta Chapter at UC Berkeley",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cal Alpha Sigma Phi | Eta Chapter Since 1913",
    description:
      "The Eta Chapter of Alpha Sigma Phi at UC Berkeley. Brotherhood, scholarship, and service since 1913.",
    site: "@calalphasig",
    creator: "@calalphasig",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://calalphasig.org",
  },
};

// JSON-LD structured data
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Cal Alpha Sigma Phi - Eta Chapter",
  alternateName: "Cal Alpha Sig",
  url: "https://calalphasig.org",
  logo: "https://calalphasig.org/icon.png",
  description:
    "The Eta Chapter of Alpha Sigma Phi fraternity at UC Berkeley, founded in 1913.",
  foundingDate: "1913",
  foundingLocation: {
    "@type": "Place",
    name: "University of California, Berkeley",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Berkeley",
    addressRegion: "CA",
    addressCountry: "US",
  },
  parentOrganization: {
    "@type": "Organization",
    name: "Alpha Sigma Phi Fraternity",
    url: "https://alphasigmaphi.org",
  },
  sameAs: [
    "https://www.instagram.com/calalphasig",
    "https://www.facebook.com/CalAlphaSig",
    "https://www.linkedin.com/company/cal-alpha-sigma-phi",
    "https://twitter.com/calalphasig",
  ],
  memberOf: {
    "@type": "Organization",
    name: "Interfraternity Council at UC Berkeley",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${libreBaskerville.variable} ${archivo.variable} ${oswald.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
