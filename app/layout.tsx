import type { Metadata } from "next";
import "./globals.css";
import { Arimo } from "next/font/google";
import Footer from "@/components/footer/Footer";
import { Navbar } from "@/components/navbar/navbar";

const arimoSans = Arimo({
  variable: "--font-arimo-sans",
  subsets: ["latin"],
});


const arimo = Arimo({
  variable: "--font-arimo",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Invest in 7 days",
  description: "Learn to invest in 7 days",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${arimoSans.variable} ${arimo.variable} antialiased`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
