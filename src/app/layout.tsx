import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";


const PoppinsFont = Poppins({
  variable: '--font-poppins',
  subsets: ["latin"],
  weight: ['400',"600","700"]
})

export const metadata: Metadata = {
  title: "MyNotes",
  description: "Store your notes which never fade up",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${PoppinsFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
