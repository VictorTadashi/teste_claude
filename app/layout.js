import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Victor Tadashi | Software Engineer",
  description:
    "Portfolio de Victor Tadashi - Engenheiro de Software, Web Developer e Web Designer. Estudante de Engenharia de Software na FIAP.",
  keywords: ["Victor Tadashi", "Software Engineer", "Web Developer", "Portfolio", "FIAP"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased noise`}
      >
        {children}
      </body>
    </html>
  );
}
