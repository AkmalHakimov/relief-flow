import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/dashboard/Navbar";
import { EmergencyBanner } from "@/components/dashboard/EmergencyBanner";

export const metadata: Metadata = {
  title: "ReliefMap — Emergency Resource Finder",
  description: "Find shelters, food, medical care, and emergency resources near you.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="h-full flex flex-col bg-[#0f1117] text-white">
        <EmergencyBanner />
        <Navbar />
        <main className="flex-1 flex flex-col overflow-hidden">{children}</main>
      </body>
    </html>
  );
}
