import type { Metadata } from "next";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ToastProvider } from "@/components/ui/Toast";
import { SeyalProvider } from "@/components/SeyalProvider";
import { MeshBackground } from "@/components/ui/MotionPrimitives";
import "./globals.css";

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
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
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
