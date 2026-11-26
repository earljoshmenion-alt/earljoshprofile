import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { UIProvider } from "@/components/ui-provider";
import { profile } from "@/content/profile";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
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
      className={`${inter.variable} ${jakarta.variable} ${jetbrains.variable} antialiased`}
    >
      <body className="font-sans selection:bg-accent selection:text-accent-ink">
        <UIProvider>{children}</UIProvider>
      </body>
    </html>
  );
}
