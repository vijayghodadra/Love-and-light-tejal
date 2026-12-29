'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { Toaster } from 'react-hot-toast';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import BookSplashOverlay from '@/components/BookSplashOverlay';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  const [showSplash, setShowSplash] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
    if (pathname === '/') {
      try {
        if (!sessionStorage.getItem('hasSeenSplash')) {
          setShowSplash(true);
        }
      } catch {
        setShowSplash(true);
      }
    }
  }, [pathname]);

  // Check if we're on the splash page
  const isSplashPage = pathname === '/splash';

  // Pages without a full-bleed hero banner at the top need 80px offset below the fixed navbar
  const needsHeaderOffset =
    pathname.startsWith('/account') ||
    pathname.startsWith('/admin') ||
    pathname === '/privacy-policy' ||
    pathname === '/terms-of-service' ||
    pathname === '/refund-policy' ||
    pathname === '/disclaimer' ||
    pathname === '/forgot-password';

  // Show a simple loading state while mounting
  if (!mounted) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'radial-gradient(circle at center, #FFFFFF, #FFE8F0)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{
          width: '50px',
          height: '50px',
          border: '3px solid rgba(244, 143, 177, 0.3)',
          borderTopColor: '#E8558D',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }} />
        <style jsx>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <>
      {showSplash && pathname === '/' && (
        <BookSplashOverlay onComplete={() => setShowSplash(false)} />
      )}
      <div className="content-wrapper">
        {!isSplashPage && <Navbar />}
        <main className="min-h-screen" style={{ paddingTop: !isSplashPage && needsHeaderOffset ? '80px' : '0' }}>
          {children}
        </main>
        {!isSplashPage && <Footer />}
      </div>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#4B3F6B',
            color: '#fff',
          },
          success: {
            iconTheme: {
              primary: '#B8A9C9',
              secondary: '#fff',
            },
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />
    </>
  );
}
