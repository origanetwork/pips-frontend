import type { Metadata } from "next";
import "./_styles/globals.css";
import localFont from "next/font/local";
import { Inter ,Montserrat , Manrope , Poppins , Instrument_Sans } from "next/font/google";

const montserrat = Montserrat({ subsets: ["latin"] , weight: ["400", "500", "600", "700", "800", "900"] , variable: "--font-montserrat" });
const poppins = Poppins({ subsets: ["latin"] , weight: ["400", "500", "600", "700", "800",] , variable: "--font-poppins" });
const montserratLocal = localFont({
  src: [
    {
      path: '../../public/fonts/Montserrat-ExtraBold.woff',
      weight: '900',
      style: 'normal',
    }
  ],
  variable: '--font-montserrat-local'
})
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
      <body className={`antialiased ${montserrat.variable} ${poppins.variable} ${montserratLocal.variable}`}>
        {children}
      </body>
    </html>
  );
}
