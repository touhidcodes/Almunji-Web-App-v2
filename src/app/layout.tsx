import Providers from "@/providers/providers";
import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "Almunji",
  description: "Almunji Web App v2",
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
      className="font-sans"
    >
      <body className="antialiased">
        <Providers>{children}</Providers>
        <Toaster position="top-right" richColors closeButton duration={3000} />
      </body>
    </html>
  );
}
