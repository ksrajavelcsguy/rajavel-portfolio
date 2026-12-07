import './globals.css';
import { Inter } from 'next/font/google';
import Nav from '../components/Nav';
import Footer from '../components/Footer';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });

export const metadata = {
  metadataBase: new URL('https://ksrajavel.com'),
  title: 'Rajavel KS | Technical Lead, AI Platforms',
  description:
    'Rajavel KS is a Technical Lead for AI platforms on Google Cloud at Tech Mahindra, Bengaluru, working on secure, governed and cost-aware AI in production.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Rajavel KS | Technical Lead, AI Platforms',
    description: 'Secure, governed and cost-aware AI platforms on Google Cloud.',
    url: 'https://ksrajavel.com',
    siteName: 'Rajavel KS',
    locale: 'en_IN',
    type: 'profile',
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport = { themeColor: '#000000' };

export default function RootLayout({ children }) {
  return (
    <html lang='en-IN' className={inter.variable}>
      <body>
        <a className='skip' href='#main'>
          Skip to content
        </a>
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
