
'use client';
import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

export default function GA(){
  const id = process.env.NEXT_PUBLIC_GA_ID;
  const pathname = usePathname();
  useEffect(()=>{
    if (!id || !(window as any).gtag) return;
    (window as any).gtag('event', 'page_view', { page_path: pathname });
  }, [pathname, id]);
  if (!id) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${id}');
        `}
      </Script>
    </>
  );
}
