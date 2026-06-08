import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/components/AuthProvider';
import { AuthCheck } from '@/components/AuthCheck';
import Link from 'next/link';
import SidebarNavigation from '@/components/SidebarNavigation';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'PRISM OS — Command Centre',
  description: 'Standalone Parent Portal and Master Data Control Centre',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} dark antialiased h-full`}>
      <body className="min-h-full bg-[var(--bg-primary)] text-[var(--text-secondary)] font-sans flex flex-col md:flex-row overflow-x-hidden">
        <AuthProvider>
          <AuthCheck>
            <div className="flex flex-col md:flex-row min-h-screen w-full">
              {/* Sidebar Navigation */}
              <SidebarNavigation />

              {/* Main Content Area */}
              <main className="flex-1 p-4 md:p-8 overflow-y-auto">
                <div className="mx-auto w-full max-w-7xl">
                  {children}
                </div>
              </main>
            </div>
          </AuthCheck>
        </AuthProvider>
      </body>
    </html>
  );
}
