import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Newsletter from "@/components/layout/Newsletter";
import { AuthProvider } from "@/lib/AuthContext";

export const metadata: Metadata = {
  title: {
    default: "Himalayan Utopia | Premium Nepal Trekking Adventures",
    template: "%s | Himalayan Utopia",
  },
  description:
    "Curated Himalayan expeditions for the modern explorer. Expert guides, intimate groups, responsible adventure.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased font-body">
        <AuthProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Newsletter />
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
