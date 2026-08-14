// app/clear-cookies/page.tsx
"use client";
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

const ClearCookiesPage = () => {
  const router = useRouter();

  useEffect(() => {
    // Redirect to the route that clears the cookies
    router.push('/');
  }, [router]);

  return null; // You can show a loader here if you want
};

export default ClearCookiesPage;

