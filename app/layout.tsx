import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const cinetype = localFont({
  src: "../public/fonts/gt-cinetype-trial/GT-Cinetype-Regular.woff2",
  variable: "--font-cinetype",
  display: "swap",
});

const cinetypeMono = localFont({
  src: "../public/fonts/gt-cinetype-trial/GT-Cinetype-Mono.woff2",
  variable: "--font-cinetype-mono",
  display: "swap",
});

const cinetypeLight = localFont({
  src: "../public/fonts/gt-cinetype-trial/GT-Cinetype-Light.woff2",
  variable: "--font-cinetype-light",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Make — Making things has never been easier",
  description:
    "Open-source design marketplace to make your objects in workshops near you.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cinetype.variable} ${cinetypeMono.variable} ${cinetypeLight.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
