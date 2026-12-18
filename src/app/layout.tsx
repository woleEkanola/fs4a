import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import ReactQueryProvider from "./react-query-context";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Food Safety for All",
  description: "Promoting food safety culture from farm to market",
};

export default async function RootLayout ({ children }: Readonly<{
  children: React.ReactNode;
}>) 
  
{
  

  return (
    <html lang="en">
      <body className={inter.className}>
        <ReactQueryProvider>
          {children}
          <Toaster />
        </ReactQueryProvider>
        <Analytics />
      </body>
    </html>
  );
}
