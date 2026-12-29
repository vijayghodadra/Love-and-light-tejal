'use client';

import { useRouter } from 'next/navigation';
import BookSplashOverlay from '@/components/BookSplashOverlay';

export default function SplashPage() {
  const router = useRouter();

  return (
    <BookSplashOverlay
      onComplete={() => {
        router.replace('/');
      }}
    />
  );
}
