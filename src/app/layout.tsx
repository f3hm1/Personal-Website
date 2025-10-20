import "./globals.css";
import type { ReactNode } from "react";
import { Providers } from "@/components/common/Providers";

export const metadata = {
  title: "Fahmi Reyhan Ramadhani | Portfolio",
  description: "Personal Website built with Next.js and Tailwind CSS",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
