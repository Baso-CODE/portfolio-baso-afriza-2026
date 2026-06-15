import BackToTopBtn from "@/components/backToTopBtn";
import Footer from "@/components/footer";
import Header from "@/components/header";
import type { Metadata } from "next";
import { Playfair_Display, Work_Sans } from "next/font/google";
import "./globals.css";

// Font untuk Judul (Heading)
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

// Font untuk Isi (Body)
const workSans = Work_Sans({
  subsets: ["latin"],
  variable: "--font-work-sans",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
});

// Metadata diupdate agar sangat SEO-friendly
export const metadata: Metadata = {
  title: "Baso Afriza | Full-Stack Web Developer & SEO Specialist",
  description:
    "Portfolio of Baso Afriza, a Full-Stack Web Developer and Technical SEO Specialist engineering scalable web applications and driving digital growth.",
  keywords: [
    "Baso Afriza",
    "Full-Stack Developer",
    "SEO Specialist",
    "Web Developer Indonesia",
    "Next.js Developer",
    "Technical SEO",
  ],
  authors: [{ name: "Baso Afriza" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${workSans.variable} h-full antialiased`}
      suppressHydrationWarning>
      <body className="min-h-full flex flex-col font-body">
        <Header />
        {children}
        <BackToTopBtn />
        <Footer />
      </body>
    </html>
  );
}
