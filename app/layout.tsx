import type { Metadata } from 'next';
import { Inter, Outfit } from 'next/font/google';
import './globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import StickyBottomBar from '../components/StickyBottomBar';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' });

export const metadata: Metadata = {
  title: 'Sri Siva Sakthi Lorry Transport | Kovilpatti',
  description: 'Fast & Reliable Lorry Transport in Kovilpatti. Affordable rates, on-time delivery. Serving Kovilpatti and all over Tamil Nadu.',
  keywords: 'Lorry transport Kovilpatti, Truck booking Tamil Nadu, Transport service Kovilpatti, Goods shifting Tamil Nadu, Logistics Kovilpatti',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${outfit.variable} font-sans antialiased min-h-screen flex flex-col bg-brand-gray selection:bg-brand-yellow selection:text-brand-black`}>
        <Navbar />
        {children}
        <Footer />
        <StickyBottomBar />
      </body>
    </html>
  );
}
