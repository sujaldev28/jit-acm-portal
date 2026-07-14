import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "JIT ACM Student Chapter | Jhulelal Institute of Technology, Nagpur",
  description:
    "Official ACM Student Chapter of Jhulelal Institute of Technology, Nagpur empowering future innovators through computing, research, hackathons, and open source leadership.",
  keywords: [
    "ACM Student Chapter",
    "JIT Nagpur",
    "Jhulelal Institute of Technology",
    "JIT ACM",
    "Computer Science Club Nagpur",
    "Hackathons Nagpur",
    "Competitive Programming",
    "Open Source India"
  ],
  authors: [{ name: "JIT ACM Student Chapter Tech Team" }],
  openGraph: {
    title: "JIT ACM Student Chapter | Code. Create. Innovate.",
    description:
      "World-class ACM Student Chapter cultivating technical mastery, AI research, and computing innovation at JIT Nagpur.",
    url: "https://jit.acm.org",
    siteName: "JIT ACM Chapter",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "JIT ACM Student Chapter",
    description: "Code. Create. Innovate. Together.",
    creator: "@jitacm",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased min-h-screen flex flex-col justify-between selection:bg-blue-600 selection:text-white">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
