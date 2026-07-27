import type { Metadata } from "next";
import { Albert_Sans, Fragment_Mono } from "next/font/google";
import "./globals.css";

const albert = Albert_Sans({ 
  subsets: ["latin"], 
  variable: "--font-albert",
  weight: ["300", "400", "500", "600", "700"] 
});

const fragment = Fragment_Mono({ 
  subsets: ["latin"], 
  variable: "--font-fragment",
  weight: "400"
});

export const metadata: Metadata = {
  title: "Venugopal | Frontend Developer",
  description: "Building Beyond Possible.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body 
        className={`${albert.variable} ${fragment.variable} antialiased bg-[#f4f7f9] text-gray-900`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}