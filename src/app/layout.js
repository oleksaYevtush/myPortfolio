import './globals.css';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#1a110b',
};

export const metadata = {
  title: 'Oleksa Yevtush | Frontend Developer Portfolio',
  description: 'Portfolio website showcasing frontend development projects, skills, and experience built with Next.js and Tailwind CSS.',
  alternates: { canonical: 'https://portfolio-oleksa-yevtush.vercel.app/' },
  openGraph: {
    title: 'Oleksa Yevtush | Frontend Developer Portfolio',
    description: 'Portfolio website showcasing frontend development projects, skills, and experience built with Next.js and Tailwind CSS.',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

