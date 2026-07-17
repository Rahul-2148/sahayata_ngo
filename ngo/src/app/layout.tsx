import "@/styles/globals.css";
import React from "react";
import { Manrope, Fraunces } from 'next/font/google';
import ThemeProvider from "@/components/ui/ThemeProvider";
import { AuthSessionProvider } from "@/components/providers/AuthSessionProvider";

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
});

export const metadata = {
  title: "HopeForAll | Children, Communities, Change",
  description: "A premium NGO platform for donations, campaigns, impact stories, and role-based operations.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${fraunces.variable}`} suppressHydrationWarning>
      <body className="min-h-screen bg-[color:var(--background)] text-[color:var(--foreground)] antialiased">
        <AuthSessionProvider>
          <ThemeProvider>{children}</ThemeProvider>
        </AuthSessionProvider>
      </body>
    </html>
  );
}
