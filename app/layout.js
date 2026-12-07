import './globals.css';
import { Inter, Fraunces } from 'next/font/google';
import Nav from '../components/Nav';
import Footer from '../components/Footer';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const serif = Fraunces({ subsets: ['latin'], variable: '--font-serif', display: 'swap' });

export const metadata = {
  metadataBase: new URL('https://ksrajavel.com'),
  title: 'Rajavel KS | Technical Lead, AI Platforms',
  description:
    'Rajavel KS is a Technical Lead for AI platforms on Google Cloud at Tech Mahindra, Bengaluru. He makes AI safe, affordable and trustworthy enough to run in production.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Rajavel KS | Technical Lead, AI Platforms',
    description: 'I make AI safe, affordable and trustworthy enough to run in production.',
    url: 'https://ksrajavel.com',
    siteName: 'Rajavel KS',
    locale: 'en_IN',
    type: 'profile',
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport = { themeColor: '#fbf9f6' };

export default function RootLayout({ children }) {
  return (
    <html lang='en-IN' className={inter.variable + ' ' + serif.variable}>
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
