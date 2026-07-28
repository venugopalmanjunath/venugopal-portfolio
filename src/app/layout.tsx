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
  metadataBase: new URL("https://venugopal.web.id"),
  title: {
    default: "Venugopal | Frontend Developer & Design Craftsperson",
    template: "%s | Venugopal",
  },
  description: "Frontend Developer building useful products, experimenting with emerging web technology, and crafting high-performance digital experiences.",
  openGraph: {
    title: "Venugopal | Frontend Developer & Design Craftsperson",
    description: "Building useful products, experimenting with emerging technology, and turning the process into stories worth sharing.",
    url: "https://venugopal.web.id",
    siteName: "Venugopal Portfolio",
    images: [
      {
        url: "/images/Base_image_desktop.png",
        width: 1200,
        height: 630,
        alt: "Venugopal Portfolio Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Venugopal | Frontend Developer & Design Craftsperson",
    description: "Building useful products, experimenting with emerging technology, and turning the process into stories worth sharing.",
    images: ["/images/Base_image_desktop.png"],
  },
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