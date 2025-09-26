import { Public_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
});

export const metadata = {
  title: "ScapeSync",
  description: "ScapeSync was created by Eftajul Islam Shadi.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${publicSans.variable} antialiased`}>
        {/* Navbar */}
        <header className="container mx-auto px-4 md:px-16 lg:px-[80px] xl:px-[40px]">
          <Navbar />
        </header>

        {/* Main Content */}
        <main className="min-h-screen container mx-auto px-4 md:px-16 lg:px-[80px] xl:px-[40px]">
          {children}
        </main>

        {/* Footer */}
        <Footer />
      </body>
    </html>
  );
}
