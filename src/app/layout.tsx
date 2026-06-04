import type { Metadata } from 'next';
import { Inter, Be_Vietnam_Pro } from 'next/font/google';
import './globals.css';
import '@/styles/globals.css';
import { ModalProvider } from '@/context/ModalContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ChatbotZalo from '@/components/ChatbotZalo';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const beVietnamPro = Be_Vietnam_Pro({
  weight: ['400', '500', '600', '700', '800'],
  style: ['normal', 'italic'],
  subsets: ['latin', 'vietnamese'],
  variable: '--font-be-vietnam',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'AndyVisa - Dịch vụ Visa & Passport Chuyên Nghiệp',
  description: 'Hỗ trợ làm visa Mỹ, Châu Âu, Châu Á và Passport chuyên nghiệp. Tỷ lệ thành công 97%.',
  metadataBase: new URL('https://andyvisa.com'),
  openGraph: {
    title: 'AndyVisa - Dịch vụ Visa & Passport',
    description: 'Hỗ trợ làm visa Mỹ, Châu Âu, Châu Á và Passport chuyên nghiệp.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AndyVisa',
    description: 'Dịch vụ Visa & Passport Chuyên Nghiệp',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" className={`${inter.variable} ${beVietnamPro.variable}`}>
      <body>
        <ModalProvider>
          <Header />
          {children}
          <Footer />
          <ChatbotZalo />
        </ModalProvider>
      </body>
    </html>
  );
}
