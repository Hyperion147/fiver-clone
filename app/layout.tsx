import type { Metadata } from "next";
import "./globals.css";
import { QueryProvider } from "@/components/QueryProvider";

export const metadata: Metadata = {
  title: "StudentHub - Connecting Students & Recruiters",
  description: "Empowering students to showcase their skills and recruiters to discover exceptional talent. Join the platform that bridges the gap between education and opportunity.",
  keywords: ["students", "recruiters", "hiring", "talent", "jobs", "internships", "careers"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <QueryProvider>
          {children}
        </QueryProvider>
      </body>
    </html>
  );
}

