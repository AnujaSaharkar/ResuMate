import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { AuthProvider } from "@/context/AuthContext";
import { ResumeProvider } from "@/context/ResumeContext";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ResuMate — AI-Powered Resume Builder",
    template: "%s | ResuMate",
  },
  description:
    "Build a professional, ATS-optimized resume in minutes using AI. Generate summaries, skills, and descriptions tailored to your role.",
  keywords: ["resume builder", "AI resume", "ATS score", "job application", "CV builder"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider>
          <AuthProvider>
            <ResumeProvider>
              {children}
            </ResumeProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
