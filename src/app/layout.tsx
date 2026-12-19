import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ToastProvider } from "@/components/ui/Toast";
import { SeyalProvider } from "@/components/SeyalProvider";
import { MeshBackground } from "@/components/ui/MotionPrimitives";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Seyal. | AI-Era Freelance Marketplace",
  description:
    "Hire vetted developers, designers, AI engineers, and writers in days. Escrow-protected milestones, live collaboration, and instant proposals.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${plusJakarta.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[var(--fm-bg)] text-[var(--fm-ink)] font-sans antialiased selection:bg-violet-600 selection:text-white">
        <ThemeProvider>
          <ToastProvider>
            <SeyalProvider>
              <MeshBackground />
              <div className="grain-overlay" aria-hidden="true" />
              {children}
            </SeyalProvider>
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
