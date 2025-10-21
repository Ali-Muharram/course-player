import type { Metadata } from "next";
import { League_Spartan } from "next/font/google";
import "../styles/globals.css";
import PdfReader from "@/components/PdfReader";
import Exam from "@/components/Exam/Exam";
import { Suspense } from "react";


const leagueSpartan = League_Spartan({
  variable: "--font-league-spartan",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Course Player",
  description: "An elegant and fast course player built with Next.js",
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html dir="ltr" lang="en" className={leagueSpartan.variable}>
      <body className="font-sans py-4 px-2 md:px-5  min-h-dvh max-w-screen-xl mx-auto bg-gray-500 antialiased bg-white text-gray-900">
       
        {children}
        <Suspense fallback={null}>
          <PdfReader />
          <Exam />
        </Suspense>
      </body>
    </html>
  );
}
