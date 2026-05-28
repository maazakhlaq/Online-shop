import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import StoreProvider from './StoreProvider';
 
import { Toaster } from 'react-hot-toast';
import Header from './components/Header';
import CartDrawer from './cart/cartDrawer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'FaryalliBass - Premium Clothing Store',
  description: 'Discover the latest fashion at FaryalliBass',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <StoreProvider>
          <Header />
          {children}
          <CartDrawer />
          <Toaster position="bottom-right" />
        </StoreProvider>
      </body>
    </html>
  );
}