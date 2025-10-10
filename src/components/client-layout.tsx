'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Toaster } from '@/components/ui/toaster';
import { Chatbot } from '@/components/chatbot';

export function ClientLayout({
    children,
  }: Readonly<{
    children: React.ReactNode;
  }>) {
    return (
        <div className="flex min-h-screen flex-col font-body antialiased">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <Chatbot />
          <Toaster />
        </div>
    )
}
