import type { Metadata } from "next";
import "./_styles/globals.css";
import { Inter ,Montserrat , Manrope , Poppins , Instrument_Sans } from "next/font/google";

const inter = Inter({ subsets: ["latin"] , variable: "--font-inter" });
const montserrat = Montserrat({ subsets: ["latin"] , weight: ["400", "500", "600", "700", "800", "900"] , variable: "--font-montserrat" });
const manrope = Manrope({ subsets: ["latin"] , weight: ["400", "500", "600", "700", "800",] , variable: "--font-manrope" });
const poppins = Poppins({ subsets: ["latin"] , weight: ["400", "500", "600", "700", "800",] , variable: "--font-poppins" });
const instrumentSans = Instrument_Sans({ subsets: ["latin"] , weight: ["400", "500", "600", "700",] , variable: "--font-instrument-sans" });

export const metadata: Metadata = {
  title: "Pips Theory",
  description: "A modern web application built with Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`antialiased ${inter.variable} ${montserrat.variable} ${manrope.variable} ${poppins.variable} ${instrumentSans.variable}`}>
        {children}
      </body>
    </html>
  );
}
