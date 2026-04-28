
import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ChatBot } from '@/components/ai/ChatBot';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'Xaverius Gateway | SMA Xaverius 1 Palembang',
  description: 'Website resmi SMA Xaverius 1 Palembang. Membangun generasi cerdas, berintegritas, dan berjiwa melayani.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
        <ChatBot />
        <Toaster />
      </body>
    </html>
  );
}
