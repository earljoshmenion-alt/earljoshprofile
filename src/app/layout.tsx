import type { Metadata } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import { UIProvider } from "@/components/ui-provider";
import { profile } from "@/content/profile";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const serif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${profile.name} — Web Developer & Information Systems Specialist`,
  description:
    "Portfolio of Earl Josh G. Menion — Web Developer & Information Systems Graduate specializing in React, Vue.js, Python, Supabase, and accessible web interfaces.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${serif.variable} ${jetbrains.variable} antialiased`}
    >
      <body className="font-sans selection:bg-accent selection:text-accent-ink">
        <UIProvider>{children}</UIProvider>
      </body>
    </html>
  );
}
