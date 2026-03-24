'use client';


import { ReactQueryProvider } from '@/components/providers/react-query-provider';
import { ToastProvider, Toaster } from '@/components/ui/toast';
import { AuthProvider } from '@/lib/auth/AuthContext';
import { SessionProvider } from 'next-auth/react';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ReactQueryProvider>
      <SessionProvider>
        <AuthProvider>
          <ToastProvider>
            {children}
            <Toaster />
          </ToastProvider>
        </AuthProvider>
      </SessionProvider>
    </ReactQueryProvider>
  );
}
