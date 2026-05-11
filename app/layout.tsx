import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://apex-plumbing.vercel.app"),
  title: {
    default: "Apex Plumbing Services | Plumber in Manchester",
    template: "%s | Apex Plumbing Services",
  },
  description:
    "Trusted Manchester plumbers. Boiler servicing, emergency callouts, bathroom fitting. Call 0161 000 0000.",
  openGraph: {
    siteName: "Apex Plumbing Services",
    locale: "en_GB",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <Nav />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
