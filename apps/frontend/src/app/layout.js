import { Fredoka } from "next/font/google";
import TopNavbar from "@/app/initials/TopNavbar";
import "./globals.css";
import Footer from "./initials/Footer";


// const fredokaFont = "";

const fredokaFont = Fredoka({
  variable: "--font-fredoka-alt",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "Spiritual Bazaar – Divine Shopping & Knowledge Hub",
  description:
    "Discover spiritual products, sacred blogs, and divine insights. Shop, learn, and connect through a Hindu-themed eCommerce and blog platform built with modern performance in mind.",
  keywords: [
    "Spiritual",
    "Hindu",
    "eCommerce",
    "Ayurveda",
    "Bhakti",
    "Meditation",
    "Spiritual Blog",
    "Divine Shop",
    "Online Puja Items",
  ],
  authors: [{ name: "Google IT Solution" }],
  creator: "Google IT Solution",
  metadataBase: new URL("https://yourdomain.com"),
  openGraph: {
    title: "Spiritual Bazaar – Divine Shopping & Knowledge Hub",
    description:
      "Explore a sacred journey of shopping and wisdom with spiritual products and blogs rooted in Hindu culture.",
    url: "https://yourdomain.com",
    siteName: "Spiritual Bazaar",
    images: [
      {
        url: "https://yourdomain.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Spiritual Bazaar OG Image",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Spiritual Bazaar – Divine Shopping & Knowledge Hub",
    description:
      "Shop spiritual products and read divine blogs on a sacred Hindu-themed platform.",
    images: ["https://yourdomain.com/twitter-image.jpg"],
    creator: "@yourTwitterHandle",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="robots" content="index, follow" />
        <meta name="rating" content="General" />
        <meta name="revisit-after" content="7 days" />
        <meta name="language" content="English" />
        <link rel="canonical" href="https://yourdomain.com" />
      </head>
      <body className={`${fredokaFont.className} antialiased`}>
        <TopNavbar />
        {children}
        <Footer />

      </body>
    </html>
  );
}
