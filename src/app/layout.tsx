import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "../../Components/Navbar";
import Footer from "../../Components/Footer";
import "./globals.css";
import AOSInit from "../../Components/AOSInit";
import "aos/dist/aos.css";
import SmoothScroll from "../../Components/SmoothScroll";
import "lenis/dist/lenis.css";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hotel sahana castle",
  description: "Urban Tea House",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
       
        <SmoothScroll/>
       <AOSInit />
        <Navbar />

        <main className="flex-1">
          {children}
        </main>

        <Footer />

      </body>
    </html>
  );
}