import type { Metadata } from "next";import "./globals.css";
export const metadata: Metadata = { title: "TINY CHEF — Kids Cooking Adventure", description: "Cook, learn, and eat! Cooking adventures that teach math and science." };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="en" className="h-full"><body className="min-h-full flex flex-col bg-[#FFF7ED] text-[#1A1A2E] font-sans">{children}</body></html>; }
