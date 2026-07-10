import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import ScrollProvider from "@/components/Providers/ScrollProvider";
import CommandPalette from "@/components/OS/CommandPalette";
import "./globals.css";

// Configure premium fonts mapping to layout variables
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-code",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Krish Gupta | AI & Machine Learning Engineer | KRISH AI OS",
  description: "Portfolio of Krish Gupta, AI & Machine Learning Engineer and B.Tech CSE (AI) student. Discover intelligent applications in NLP, predictive analytics, and full stack web environments.",
  keywords: [
    "Krish Gupta",
    "AI Engineer",
    "Machine Learning Engineer",
    "B.Tech CSE AI",
    "Natural Language Processing",
    "React Three Fiber",
    "Portfolio"
  ],
  authors: [{ name: "Krish Gupta", url: "https://github.com/Krish6004" }],
  openGraph: {
    title: "Krish Gupta | AI & Machine Learning Engineer Portfolio",
    description: "Personal operating system dashboard displaying works in AI, ML NLP algorithms, and interactive modern frontends.",
    url: "https://krishgupta.dev",
    siteName: "KRISH AI OS",
    images: [
      {
        url: "https://github.com/Krish6004.png",
        width: 600,
        height: 600,
        alt: "Krish Gupta Avatar",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Krish Gupta | AI & Machine Learning Engineer Portfolio",
    description: "Personal operating system dashboard displaying works in AI, ML NLP algorithms, and interactive modern frontends.",
    images: ["https://github.com/Krish6004.png"],
  },
  metadataBase: new URL("https://krishgupta.dev"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#050816]">
        <ScrollProvider>
          {children}
          <CommandPalette />
        </ScrollProvider>
      </body>
    </html>
  );
}
