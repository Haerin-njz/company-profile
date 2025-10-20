import type { Metadata } from 'next'; 
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from './components/Navbar';
import React from 'react'; 

const inter = Inter({ subsets: ['latin'] });


export const metadata: Metadata = {
  title: 'Dapur Api',
  description: 'Building the Future Kitchen',
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        <main className="container mx-auto p-4">{children}</main>
      </body>
    </html>
  );
}