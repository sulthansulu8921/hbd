import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import AudioPlayer from "@/components/AudioPlayer";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "A Birthday Journey for Hiba Fathima | Celebrating an Amazing Friend",
  description: "An unforgettable digital birthday gift for Hiba Fathima celebrating friendship, gratitude, and wonderful memories.",
  keywords: ["Hiba Fathima", "Birthday", "Friendship", "Celebration", "Memories", "Interactive Journey"],
  openGraph: {
    title: "A Birthday Journey for Hiba Fathima",
    description: "An unforgettable digital birthday gift celebrating Hiba Fathima's special day.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${poppins.variable} ${inter.variable} antialiased min-h-screen relative bg-gradient-to-b from-rose-950 via-pink-950 to-purple-950 text-pink-50 selection:bg-pink-500 selection:text-white`}
      >
        <SmoothScroll>
          {children}
          <AudioPlayer />
        </SmoothScroll>
      </body>
    </html>
  );
}
